import mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "cinematicket_app",
    password: process.env.DB_PASSWORD || "cinematicket_dev",
    database: process.env.DB_NAME || "cinematicket",
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10
});

export function verificaBazaDeDate() {
    return pool.query("SELECT 1");
}
