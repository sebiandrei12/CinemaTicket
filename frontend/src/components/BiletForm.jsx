import { useState } from "react";
import styles from "./BiletForm.module.css";

const TIPURI = [{ value: "standard", label: "Standard" }, { value: "vip", label: "VIP" }, { value: "student", label: "Student" }];
const PROIECTII = ["2D", "3D", "IMAX"];

export default function BiletForm({ categorii = [], initial, onSubmit, submitLabel = "Adaugă bilet", resetDupaSalvare = true, arataStatus = false }) {
    const [date, setDate] = useState(() => initial ? { titlu: initial.titlu ?? "", tip: initial.tip ?? "standard", sala: String(initial.sala ?? 1), ora: initial.ora ?? "19:00", loc: initial.loc ?? "", proiectie: initial.proiectie ?? "2D", categorie_id: initial.categorie_id ?? "", gata: Boolean(initial.gata) } : { titlu: "", tip: "standard", sala: "1", ora: "19:00", loc: "", proiectie: "2D", categorie_id: "", gata: false });
    const [eroare, setEroare] = useState(""); const [trimite, setTrimite] = useState(false);
    function update(camp, valoare) { setDate((prev) => ({ ...prev, [camp]: valoare })); }
    function valideaza() { if (!date.titlu.trim()) return "Titlul filmului este obligatoriu."; if (date.titlu.trim().length > 100) return "Titlul poate avea maximum 100 de caractere."; if (!Number.isInteger(Number(date.sala)) || Number(date.sala) < 1 || Number(date.sala) > 20) return "Sala trebuie să fie un număr între 1 și 20."; if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(date.ora)) return "Ora trebuie să fie în format HH:MM."; if (!/^[A-Za-z]\d{1,3}$/.test(date.loc.trim())) return "Locul trebuie să fie de forma A12 sau B07."; return ""; }
    async function handleSubmit(event) { event.preventDefault(); if (trimite) return; const mesaj = valideaza(); if (mesaj) { setEroare(mesaj); return; } setEroare(""); setTrimite(true); try { await onSubmit({ titlu: date.titlu.trim(), tip: date.tip, sala: Number(date.sala), ora: date.ora, loc: date.loc.trim().toUpperCase(), proiectie: date.proiectie, categorie_id: date.categorie_id === "" ? null : Number(date.categorie_id), ...(arataStatus ? { gata: date.gata } : {}) }); if (resetDupaSalvare) setDate({ titlu: "", tip: "standard", sala: "1", ora: "19:00", loc: "", proiectie: "2D", categorie_id: "", gata: false }); } catch (err) { setEroare(err.message); } finally { setTrimite(false); } }
    return <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
        <label>Titlul filmului<input value={date.titlu} onChange={(e) => update("titlu", e.target.value)} maxLength="100" data-testid="form-title" /></label>
        <label>Tipul biletului<select value={date.tip} onChange={(e) => update("tip", e.target.value)} data-testid="form-tip">{TIPURI.map((tip) => <option key={tip.value} value={tip.value}>{tip.label}</option>)}</select></label>
        <label>Sala<input type="number" min="1" max="20" value={date.sala} onChange={(e) => update("sala", e.target.value)} data-testid="form-sala" /></label>
        <label>Ora proiecției<input type="time" value={date.ora} onChange={(e) => update("ora", e.target.value)} data-testid="form-ora" /></label>
        <label>Loc<input value={date.loc} onChange={(e) => update("loc", e.target.value)} placeholder="Ex: A12" data-testid="form-loc" /></label>
        <label>Tipul proiecției<select value={date.proiectie} onChange={(e) => update("proiectie", e.target.value)} data-testid="form-proiectie">{PROIECTII.map((p) => <option key={p}>{p}</option>)}</select></label>
        <label>Categorie<select value={date.categorie_id ?? ""} onChange={(e) => update("categorie_id", e.target.value)} data-testid="form-categorie"><option value="">Fără categorie</option>{categorii.map((categorie) => <option key={categorie.id} value={categorie.id}>{categorie.nume}</option>)}</select></label>
        {arataStatus && <label><input type="checkbox" checked={date.gata} onChange={(e) => update("gata", e.target.checked)} data-testid="form-gata" /> Bilet vândut</label>}
        {eroare && <p className="error" data-testid="form-error">{eroare}</p>}
        <button type="submit" className={styles.submit} disabled={trimite} data-testid="form-submit">{trimite ? "Se salvează..." : submitLabel}</button>
    </form>;
}
