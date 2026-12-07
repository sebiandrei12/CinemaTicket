import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth-context.js";
import styles from "./AuthForm.module.css";

export default function RegisterPage() {
    const { register, user } = useAuth(); const navigate = useNavigate(); const [form, setForm] = useState({ nume: "", email: "", parola: "", confirmare: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
    if (user) { navigate("/", { replace: true }); return null; }
    function update(camp, valoare) { setForm((prev) => ({ ...prev, [camp]: valoare })); }
    async function submit(event) { event.preventDefault(); if (!form.nume.trim() || !form.email || form.parola.length < 8 || form.parola !== form.confirmare) { setError(form.parola !== form.confirmare ? "Parolele nu coincid" : "Completează corect toate câmpurile"); return; } setBusy(true); setError(""); try { await register(form.nume, form.email, form.parola); navigate("/", { replace: true }); } catch (err) { setError(err.message); } finally { setBusy(false); } }
    return <div className={styles.page}><section className="panel"><form className={styles.form} onSubmit={submit}><h2>Creează cont</h2><label>Nume<input value={form.nume} onChange={(e) => update("nume", e.target.value)} /></label><label>Email<input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} /></label><label>Parolă<input type="password" value={form.parola} onChange={(e) => update("parola", e.target.value)} /></label><label>Confirmă parola<input type="password" value={form.confirmare} onChange={(e) => update("confirmare", e.target.value)} /></label>{error && <p className="error" data-testid="register-error">{error}</p>}<button type="submit" disabled={busy}>{busy ? "Se creează..." : "Creează cont"}</button><p>Ai deja cont? <Link className={styles.link} to="/login">Intră în cont</Link></p></form></section></div>;
}
