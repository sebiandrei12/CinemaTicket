import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaBilet } from "../validation.js";

const DEMO_USER_ID = 1;
const SELECT_BILET = `SELECT b.id, b.user_id, b.categorie_id, b.titlu, b.gata, b.tip,
    b.sala, TIME_FORMAT(b.ora, '%H:%i') AS ora, b.loc, b.proiectie,
    b.created_at, c.nume AS categorie_nume
    FROM bilete b LEFT JOIN categorii c ON c.id = b.categorie_id`;

function normalize(row) {
    return { ...row, gata: Boolean(row.gata), sala: Number(row.sala) };
}

async function findBilet(id) {
    const [rows] = await pool.query(`${SELECT_BILET} WHERE b.id = ? AND b.user_id = ?`, [id, DEMO_USER_ID]);
    return rows[0] ? normalize(rows[0]) : null;
}

export default function createBileteRouter() {
    const router = Router();
    router.param("id", (req, res, next, value) => {
        const id = parseId(value);
        if (id === null) return res.status(400).json({ error: "ID invalid" });
        res.locals.biletId = id;
        next();
    });
    router.get("/", async (req, res, next) => {
        try {
            const [rows] = await pool.query(`${SELECT_BILET} WHERE b.user_id = ? ORDER BY b.gata ASC, b.created_at DESC, b.id DESC`, [DEMO_USER_ID]);
            res.json(rows.map(normalize));
        } catch (err) { next(err); }
    });
    router.get("/:id", async (req, res, next) => {
        try {
            const bilet = await findBilet(res.locals.biletId);
            if (!bilet) return res.status(404).json({ error: "Biletul nu există" });
            res.json(bilet);
        } catch (err) { next(err); }
    });
    router.post("/", async (req, res, next) => {
        const { erori, date } = valideazaBilet(req.body ?? {});
        if (erori.length) return res.status(400).json({ error: erori.join(". ") });
        try {
            const [result] = await pool.execute(
                "INSERT INTO bilete (user_id, categorie_id, titlu, gata, tip, sala, ora, loc, proiectie) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [DEMO_USER_ID, date.categorie_id, date.titlu, date.gata, date.tip, date.sala, date.ora, date.loc, date.proiectie]
            );
            res.status(201).json(await findBilet(result.insertId));
        } catch (err) { next(err); }
    });
    router.patch("/:id", async (req, res, next) => {
        const { erori, date } = valideazaBilet(req.body ?? {}, { partial: true });
        if (erori.length) return res.status(400).json({ error: erori.join(". ") });
        const columns = ["titlu", "gata", "tip", "sala", "ora", "loc", "proiectie", "categorie_id"];
        const fields = columns.filter((column) => Object.hasOwn(date, column));
        if (!fields.length) return res.status(400).json({ error: "Nimic de actualizat" });
        try {
            const values = fields.map((field) => date[field]);
            const [result] = await pool.execute(`UPDATE bilete SET ${fields.map((field) => `${field} = ?`).join(", ")} WHERE id = ? AND user_id = ?`, [...values, res.locals.biletId, DEMO_USER_ID]);
            if (!result.affectedRows) return res.status(404).json({ error: "Biletul nu există" });
            res.json(await findBilet(res.locals.biletId));
        } catch (err) { next(err); }
    });
    router.delete("/:id", async (req, res, next) => {
        try {
            const [result] = await pool.execute("DELETE FROM bilete WHERE id = ? AND user_id = ?", [res.locals.biletId, DEMO_USER_ID]);
            if (!result.affectedRows) return res.status(404).json({ error: "Biletul nu există" });
            res.status(204).end();
        } catch (err) { next(err); }
    });
    return router;
}
