import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db.js";
import { createToken, publicUser } from "../auth.js";
import { requireAuth } from "../middleware/auth.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCredentials(body, login = false) {
    const errors = [];
    if (!body || typeof body !== "object" || Array.isArray(body)) return ["Corpul cererii trebuie să fie un obiect JSON"];
    if (typeof body.email !== "string" || !EMAIL.test(body.email.trim())) errors.push("Email invalid");
    if (typeof body.parola !== "string" || (!login && body.parola.length < 8) || (login && body.parola.length === 0)) errors.push(login ? "Parola este obligatorie" : "Parola trebuie să aibă cel puțin 8 caractere");
    if (!login && (typeof body.nume !== "string" || !body.nume.trim())) errors.push("Numele este obligatoriu");
    return errors;
}

export default function createAuthRouter() {
    const router = Router();
    router.post("/register", async (req, res, next) => {
        const errors = validateCredentials(req.body, false);
        if (errors.length) return res.status(400).json({ error: errors.join(". ") });
        const nume = req.body.nume.trim(); const email = req.body.email.trim().toLowerCase();
        try {
            const hash = await bcrypt.hash(req.body.parola, 10);
            const [result] = await pool.execute("INSERT INTO users (nume, email, parola_hash) VALUES (?, ?, ?)", [nume, email, hash]);
            const user = { id: result.insertId, nume, email };
            res.status(201).json({ token: createToken(user), user });
        } catch (err) {
            if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "Există deja un cont cu acest email" });
            next(err);
        }
    });
    router.post("/login", async (req, res, next) => {
        const errors = validateCredentials(req.body, true);
        if (errors.length) return res.status(400).json({ error: errors.join(". ") });
        try {
            const email = req.body.email.trim().toLowerCase();
            const [rows] = await pool.execute("SELECT id, nume, email, parola_hash FROM users WHERE email = ?", [email]);
            const userRow = rows[0];
            const valid = userRow ? await bcrypt.compare(req.body.parola, userRow.parola_hash) : false;
            if (!valid) return res.status(401).json({ error: "Email sau parolă greșită" });
            const user = publicUser(userRow);
            res.json({ token: createToken(user), user });
        } catch (err) { next(err); }
    });
    router.get("/me", requireAuth, async (req, res, next) => {
        try {
            const [rows] = await pool.execute("SELECT id, nume, email FROM users WHERE id = ?", [req.user.id]);
            if (!rows[0]) return res.status(401).json({ error: "Token invalid sau expirat" });
            res.json(publicUser(rows[0]));
        } catch (err) { next(err); }
    });
    return router;
}
