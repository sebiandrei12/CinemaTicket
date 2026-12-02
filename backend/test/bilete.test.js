import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createApp } from "../src/app.js";

const config = JSON.parse(await readFile(new URL("../../tw.json", import.meta.url), "utf8"));
const resource = `/${config.resource}`;
const exemplu = {
    ...config.sample,
    [config.title]: "Bilet de test",
    [config.done]: false
};

async function startApi(t, app = createApp()) {
    const server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    t.after(() => new Promise((resolve, reject) => {
        server.close((err) => err ? reject(err) : resolve());
    }));

    const origin = `http://127.0.0.1:${server.address().port}`;
    return (path, options) => fetch(`${origin}${path}`, options);
}

function sendJson(api, method, path, body) {
    return api(path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
}

async function expectError(response, status, message) {
    assert.equal(response.status, status);
    assert.match(response.headers.get("content-type"), /^application\/json\b/);
    const body = await response.json();
    assert.deepEqual(Object.keys(body), ["error"]);
    assert.equal(typeof body.error, "string");
    assert.ok(body.error.length > 0);

    if (typeof message === "string") {
        assert.equal(body.error, message);
    } else if (message) {
        assert.match(body.error, message);
    }
}

test("GET returnează lista și un bilet existent", async (t) => {
    const api = await startApi(t);
    const response = await api(resource);
    assert.equal(response.status, 200);
    const bilete = await response.json();
    assert.ok(Array.isArray(bilete));
    const [primul] = bilete;
    assert.equal(primul.id, 1);
    assert.equal(primul.titlu, "Avatar");

    const detail = await api(`${resource}/${primul.id}`);
    assert.equal(detail.status, 200);
    assert.deepEqual(await detail.json(), primul);
});

test("CRUD cu datele din tw.json, sală normalizată și ID generat", async (t) => {
    const api = await startApi(t);
    const initiale = await (await api(resource)).json();
    const nextId = Math.max(...initiale.map(({ id }) => id)) + 1;
    assert.equal(typeof exemplu.sala, "string");

    const created = await sendJson(api, "POST", resource, exemplu);
    assert.equal(created.status, 201);
    const bilet = await created.json();
    assert.deepEqual(bilet, { ...exemplu, sala: Number(exemplu.sala), id: nextId });
    const path = `${resource}/${bilet.id}`;

    const detail = await api(path);
    assert.equal(detail.status, 200);
    assert.deepEqual(await detail.json(), bilet);

    const patched = await sendJson(api, "PATCH", path, { [config.done]: true });
    assert.equal(patched.status, 200);
    assert.deepEqual(await patched.json(), { ...bilet, [config.done]: true });

    const invalid = await sendJson(api, "PATCH", path, { gata: "false", sala: 9 });
    await expectError(invalid, 400, /gata/);
    assert.deepEqual(await (await api(path)).json(), { ...bilet, gata: true });

    const deleted = await api(path, { method: "DELETE" });
    assert.equal(deleted.status, 204);
    assert.equal(await deleted.text(), "");
    await expectError(await api(path), 404, "Biletul nu există");
    assert.deepEqual(await (await api(resource)).json(), initiale);

    const next = await sendJson(api, "POST", resource, exemplu);
    assert.equal(next.status, 201);
    assert.equal((await next.json()).id, bilet.id + 1);
});

test("POST și PATCH acceptă doar câmpurile modelului și normalizează valorile", async (t) => {
    const api = await startApi(t);
    const { gata: _gata, ...faraStare } = exemplu;
    const response = await sendJson(api, "POST", resource, {
        ...faraStare,
        titlu: "  Film de test  ",
        sala: 20,
        ora: "23:59",
        loc: " b07 ",
        id: 1,
        extra: "ignorat"
    });
    assert.equal(response.status, 201);
    const bilet = await response.json();
    assert.notEqual(bilet.id, 1);
    assert.deepEqual(bilet, {
        ...exemplu, id: bilet.id, titlu: "Film de test",
        sala: 20, ora: "23:59", loc: "B07", gata: false
    });

    const patched = await sendJson(api, "PATCH", `${resource}/${bilet.id}`, {
        id: 1, extra: true, sala: "1", loc: "a1", ora: "00:00"
    });
    assert.equal(patched.status, 200);
    assert.deepEqual(await patched.json(), { ...bilet, sala: 1, loc: "A1", ora: "00:00" });
});

test("POST refuză obiectul gol și titlul gol", async (t) => {
    const api = await startApi(t);
    await expectError(await sendJson(api, "POST", resource, {}), 400, /[Tt]itlul/);
    await expectError(await sendJson(api, "POST", resource, { titlu: "" }), 400, /[Tt]itlul/);
});

test("POST respinge valori invalide pentru fiecare câmp", async (t) => {
    const api = await startApi(t);
    const cazuri = [
        ["titlu", [42, "   ", "a".repeat(101)], /[Tt]itlul/],
        ["tip", ["premium", null], /[Tt]ipul biletului/],
        ["sala", [0, -4, 21, 1.5, "1.5", "", "  ", "text", "0x4", "4e0", true], /[Ss]ala/],
        ["ora", ["9:30", "24:00", "12:60"], /[Oo]ra/],
        ["loc", ["12A", "AB12", "A1234"], /[Ll]ocul/],
        ["proiectie", ["4D", "imax"], /proiecției/],
        ["gata", ["true", 1, null], /gata/]
    ];
    for (const [camp, valori, mesaj] of cazuri) {
        for (const valoare of valori) {
            const response = await sendJson(api, "POST", resource, { ...exemplu, [camp]: valoare });
            await expectError(response, 400, mesaj);
        }
    }
});

test("GET, PATCH și DELETE diferențiază un ID invalid de un bilet inexistent", async (t) => {
    const api = await startApi(t);
    const bilete = await (await api(resource)).json();
    const inexistent = Math.max(...bilete.map(({ id }) => id)) + 1;
    const iduriInvalide = ["0", "-1", "1.5", "text", "Infinity", "01", "1e0", "0x1", " 1", "9007199254740992"];

    for (const method of ["GET", "PATCH", "DELETE"]) {
        for (const id of iduriInvalide) {
            const response = await api(`${resource}/${encodeURIComponent(id)}`, { method });
            await expectError(response, 400, "ID invalid");
        }
        await expectError(await api(`${resource}/${inexistent}`, { method }), 404, "Biletul nu există");
    }
});

test("health, rute necunoscute și corpuri JSON invalide", async (t) => {
    const api = await startApi(t);
    const health = await api("/health");
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: "ok" });
    await expectError(await api("/rută-inexistentă"), 404, "Ruta nu există");

    const malformed = await api(resource, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: '{"titlu":'
    });
    await expectError(malformed, 400, /JSON invalid/);
    await expectError(await sendJson(api, "POST", resource, []), 400, /obiect JSON/);
});

test("cors permite originea implicită și cererile preflight POST și PATCH", async (t) => {
    const origin = "http://localhost:5173";
    const origineConfigurata = "http://localhost:4173";
    const origineAnterioara = process.env.CORS_ORIGIN;
    let appImplicit;
    let appConfigurat;
    try {
        delete process.env.CORS_ORIGIN;
        appImplicit = createApp();
        process.env.CORS_ORIGIN = origineConfigurata;
        appConfigurat = createApp();
    } finally {
        if (origineAnterioara === undefined) {
            delete process.env.CORS_ORIGIN;
        } else {
            process.env.CORS_ORIGIN = origineAnterioara;
        }
    }

    const api = await startApi(t, appImplicit);
    const response = await api(resource, { headers: { Origin: origin } });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), origin);
    await response.json();

    const tests = [["POST", resource], ["PATCH", `${resource}/1`]];
    for (const [method, path] of tests) {
        const preflight = await api(path, {
            method: "OPTIONS",
            headers: {
                Origin: origin,
                "Access-Control-Request-Method": method,
                "Access-Control-Request-Headers": "content-type"
            }
        });
        assert.equal(preflight.status, 204);
        assert.equal(preflight.headers.get("access-control-allow-origin"), origin);
        assert.ok(preflight.headers.get("access-control-allow-methods").split(",").includes(method));
        assert.equal(preflight.headers.get("access-control-allow-headers"), "content-type");
    }

    const apiConfigurat = await startApi(t, appConfigurat);
    const configured = await apiConfigurat(resource, { headers: { Origin: origineConfigurata } });
    assert.equal(configured.status, 200);
    assert.equal(configured.headers.get("access-control-allow-origin"), origineConfigurata);
    await configured.json();
});

test("o instanță nouă revine la datele demonstrative", async (t) => {
    const api = await startApi(t);
    const initiale = await (await api(resource)).json();
    const created = await sendJson(api, "POST", resource, exemplu);
    assert.equal(created.status, 201);
    const { id } = await created.json();
    assert.equal((await api(`${resource}/${id}`)).status, 200);

    const freshApi = await startApi(t);
    assert.deepEqual(await (await freshApi(resource)).json(), initiale);
    await expectError(await freshApi(`${resource}/${id}`), 404, "Biletul nu există");
});

test("o eroare internă răspunde cu JSON generic, fără detalii interne", async (t) => {
    const app = createApp();
    const cause = new Error("detaliu intern de test");
    app.set("json replacer", (key, value) => {
        if (key === "status") throw cause;
        return value;
    });
    const log = t.mock.method(console, "error", () => {});

    const api = await startApi(t, app);
    await expectError(await api("/health"), 500, "Eroare internă");
    assert.equal(log.mock.callCount(), 1);
    assert.deepEqual(log.mock.calls[0].arguments, [cause]);
});
