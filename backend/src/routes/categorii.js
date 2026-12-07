import { Router } from "express";
import { pool } from "../db.js";

export default function createCategoriiRouter() {
    const router = Router();
    router.get("/", async (req, res, next) => {
        try {
            const [rows] = await pool.query("SELECT id, nume FROM categorii ORDER BY nume ASC");
            res.json(rows);
        } catch (err) { next(err); }
    });
    return router;
}
