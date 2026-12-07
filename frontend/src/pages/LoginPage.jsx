import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth-context.js";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
    const { login, user } = useAuth(); const navigate = useNavigate(); const location = useLocation(); const [email, setEmail] = useState(""); const [parola, setParola] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
    if (user) { navigate("/", { replace: true }); return null; }
    async function submit(event) { event.preventDefault(); if (!email || !parola) { setError("Emailul și parola sunt obligatorii"); return; } setBusy(true); setError(""); try { await login(email, parola); navigate(location.state?.from?.pathname ?? "/", { replace: true }); } catch (err) { setError(err.message); } finally { setBusy(false); } }
    return <div className={styles.page}><section className="panel"><form className={styles.form} onSubmit={submit}><h2>Intră în cont</h2><label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="login-email" /></label><label>Parolă<input type="password" value={parola} onChange={(e) => setParola(e.target.value)} data-testid="login-password" /></label>{error && <p className="error" data-testid="login-error">{error}</p>}<button type="submit" disabled={busy} data-testid="login-submit">{busy ? "Se verifică..." : "Intră în cont"}</button><p>Nu ai cont? <Link className={styles.link} to="/register">Creează unul</Link></p></form></section></div>;
}
