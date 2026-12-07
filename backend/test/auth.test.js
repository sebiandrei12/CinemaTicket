import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { test } from "node:test";
import { requireAuth } from "../src/middleware/auth.js";

process.env.JWT_SECRET ??= "test-secret-with-at-least-32-characters-long";

function response() {
    return { statusCode: null, body: null, status(code) { this.statusCode = code; return this; }, json(value) { this.body = value; return this; } };
}

test("requireAuth acceptă Bearer JWT semnat și setează req.user", () => {
    const req = { headers: { authorization: `Bearer ${jwt.sign({ sub: 7, email: "test@example.com" }, process.env.JWT_SECRET, { algorithm: "HS256" }) }` }, get(name) { return this.headers[name.toLowerCase()]; } };
    const res = response(); let called = false;
    requireAuth(req, res, () => { called = true; });
    assert.equal(called, true);
    assert.deepEqual(req.user, { id: 7, email: "test@example.com" });
});

test("requireAuth respinge lipsa și invaliditatea tokenului", () => {
    const missing = response(); requireAuth({ get: () => undefined }, missing, () => {});
    assert.deepEqual([missing.statusCode, missing.body], [401, { error: "Autentificare necesară" }]);
    const invalid = response(); requireAuth({ get: () => "Bearer invalid" }, invalid, () => {});
    assert.deepEqual([invalid.statusCode, invalid.body], [401, { error: "Token invalid sau expirat" }]);
});
