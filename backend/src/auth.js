import jwt from "jsonwebtoken";

export function createToken(user) {
    return jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "2h", algorithm: "HS256" });
}

export function publicUser(row) {
    return { id: row.id, nume: row.nume, email: row.email };
}
