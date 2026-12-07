import express from "express";
import cors from "cors";
import createBileteRouter from "./routes/bilete.js";
import createCategoriiRouter from "./routes/categorii.js";
import createAuthRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

export function createApp() {
    const app = express();

    app.use(cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173"
    }));
    app.use(express.json());

    app.get("/health", (req, res) => {
        res.json({ status: "ok" });
    });

    app.use("/auth", createAuthRouter());
    app.use("/categorii", createCategoriiRouter());
    app.use("/bilete", requireAuth, createBileteRouter());

    app.use((req, res) => {
        res.status(404).json({ error: "Ruta nu există" });
    });

    app.use((err, req, res, next) => {
        if (res.headersSent) {
            return next(err);
        }

        if (err.type === "entity.parse.failed") {
            return res.status(400).json({ error: "Corpul cererii conține JSON invalid" });
        }
        if (err.status === 400) {
            return res.status(400).json({ error: "Cerere invalidă" });
        }
        if (err.status === 413) {
            return res.status(413).json({ error: "Corpul cererii este prea mare" });
        }
        if (err.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({ error: "Categoria nu există" });
        }
        if (err.status === 415) {
            return res.status(415).json({ error: "Codificarea corpului cererii nu este acceptată" });
        }

        console.error(err);
        res.status(500).json({ error: "Eroare internă" });
    });

    return app;
}

export default createApp();
