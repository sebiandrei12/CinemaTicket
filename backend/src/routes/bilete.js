import { Router } from "express";
import { parseId, valideazaBilet } from "../validation.js";

const BILETE_INITIALE = [
    { id: 1, titlu: "Avatar", gata: false, tip: "standard", sala: 4, ora: "19:30", loc: "A12", proiectie: "2D" },
    { id: 2, titlu: "Oppenheimer", gata: true, tip: "vip", sala: 2, ora: "21:00", loc: "B07", proiectie: "IMAX" },
    { id: 3, titlu: "Dune: Part Two", gata: false, tip: "student", sala: 1, ora: "18:00", loc: "C15", proiectie: "3D" },
    { id: 4, titlu: "Interstellar", gata: false, tip: "standard", sala: 3, ora: "20:00", loc: "D08", proiectie: "IMAX" },
    { id: 5, titlu: "Inception", gata: false, tip: "vip", sala: 5, ora: "22:00", loc: "E10", proiectie: "2D" },
    { id: 6, titlu: "Titanic", gata: false, tip: "vip", sala: 1, ora: "14:03", loc: "A12", proiectie: "3D" },
    { id: 7, titlu: "Barbie", gata: false, tip: "student", sala: 4, ora: "19:00", loc: "A13", proiectie: "IMAX" }
];

export default function createBileteRouter() {
    const router = Router();
    const bilete = BILETE_INITIALE.map((bilet) => ({ ...bilet }));
    let nextId = Math.max(0, ...bilete.map((bilet) => bilet.id)) + 1;

    router.param("id", (req, res, next, value) => {
        const id = parseId(value);
        if (id === null) {
            return res.status(400).json({ error: "ID invalid" });
        }

        const index = bilete.findIndex((bilet) => bilet.id === id);
        if (index === -1) {
            return res.status(404).json({ error: "Biletul nu există" });
        }

        res.locals.indexBilet = index;
        next();
    });

    router.get("/", (req, res) => {
        res.json(bilete);
    });

    router.get("/:id", (req, res) => {
        res.json(bilete[res.locals.indexBilet]);
    });

    router.post("/", (req, res) => {
        const { erori, date } = valideazaBilet(req.body ?? {});
        if (erori.length > 0) {
            return res.status(400).json({ error: erori.join(". ") });
        }

        const bilet = { id: nextId++, ...date };
        bilete.push(bilet);
        res.status(201).json(bilet);
    });

    router.patch("/:id", (req, res) => {
        const { erori, date } = valideazaBilet(req.body ?? {}, { partial: true });
        if (erori.length > 0) {
            return res.status(400).json({ error: erori.join(". ") });
        }

        const index = res.locals.indexBilet;
        bilete[index] = { ...bilete[index], ...date };
        res.json(bilete[index]);
    });

    router.delete("/:id", (req, res) => {
        bilete.splice(res.locals.indexBilet, 1);
        res.status(204).end();
    });

    return router;
}
