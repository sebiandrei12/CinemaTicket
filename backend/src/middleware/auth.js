import jwt from "jsonwebtoken";
import { parseId } from "../validation.js";

export function requireAuth(req, res, next) {
    const header = req.get("authorization");
    if (!header || !/^Bearer\s+\S+$/.test(header)) return res.status(401).json({ error: "Autentificare necesară" });
    const token = header.slice(7).trim();
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        const id = parseId(payload.sub);
        if (id === null || typeof payload.email !== "string") throw new Error("payload invalid");
        req.user = { id, email: payload.email };
        next();
    } catch {
        res.status(401).json({ error: "Token invalid sau expirat" });
    }
}
