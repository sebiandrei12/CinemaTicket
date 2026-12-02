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

// Configurația din .env trebuie încărcată înaintea inițializării CORS.
const { default: app } = await import("./app.js");

app.listen(port, (err) => {
    if (err) throw err;
    console.log(`API pornit pe http://localhost:${port}`);
});
