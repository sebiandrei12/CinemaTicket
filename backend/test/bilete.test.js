import assert from "node:assert/strict";
import { test } from "node:test";
import { parseId, valideazaBilet } from "../src/validation.js";

test("validarea păstrează modelul CinemaTicket și normalizează sala", () => {
    const rezultat = valideazaBilet({ titlu: " Avatar ", tip: "standard", sala: "4", ora: "19:30", loc: "a12", proiectie: "2D", categorie_id: 1 });
    assert.deepEqual(rezultat.erori, []);
    assert.deepEqual(rezultat.date, { titlu: "Avatar", tip: "standard", sala: 4, ora: "19:30", loc: "A12", proiectie: "2D", gata: false, categorie_id: 1 });
});

test("identificatorii invalizi și categoria invalidă sunt respinși", () => {
    assert.equal(parseId("1 OR 1=1"), null);
    assert.equal(parseId("1%20OR%201%3D1"), null);
    assert.ok(valideazaBilet({ titlu: "Film", tip: "standard", sala: 1, ora: "10:00", loc: "A1", proiectie: "2D", categorie_id: "x" }).erori.length);
});

test("PATCH fără câmpuri de model este detectabil de rută", () => {
    const rezultat = valideazaBilet({ id: 2, user_id: 1, created_at: "today" }, { partial: true });
    assert.deepEqual(rezultat.date, {});
    assert.deepEqual(rezultat.erori, []);
});
