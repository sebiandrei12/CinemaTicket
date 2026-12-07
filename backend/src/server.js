import { loadEnvFile } from "node:process";

try {
    loadEnvFile(new URL("../.env", import.meta.url));
} catch (err) {
    if (err.code !== "ENOENT") throw err;
}

const portText = process.env.PORT || "3001";
const port = Number(portText);
if (!/^\d+$/.test(portText) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT trebuie să fie un număr întreg între 1 și 65535");
}

if (typeof process.env.JWT_SECRET !== "string" || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET trebuie să existe și să aibă cel puțin 32 de caractere");
}

// Configurația din .env trebuie încărcată înaintea inițializării CORS.
const { default: app } = await import("./app.js");
const { verificaBazaDeDate, pool } = await import("./db.js");

try {
    await verificaBazaDeDate();
    console.log("Conexiunea la MariaDB este disponibilă.");
} catch (err) {
    console.error("MariaDB nu este disponibilă.", err.message);
    await pool.end();
    process.exit(1);
}

app.listen(port, (err) => {
    if (err) throw err;
    console.log(`API pornit pe http://localhost:${port}`);
});
