import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteBilet, fetchBilet, fetchCategorii, updateBilet } from "../api.js";
import BiletForm from "../components/BiletForm.jsx";
import styles from "./BiletDetaliuPage.module.css";

const ETICHETE_TIP = { standard: "Standard", vip: "VIP", student: "Student" };

export default function BiletDetaliuPage() {
    const { id } = useParams(); const navigate = useNavigate();
    const [bilet, setBilet] = useState(null); const [categorii, setCategorii] = useState([]); const [error, setError] = useState(null); const [editare, setEditare] = useState(false);
    useEffect(() => { let ignore = false; Promise.all([fetchBilet(id), fetchCategorii()]).then(([ticket, categories]) => { if (!ignore) { setBilet(ticket); setCategorii(categories); } }).catch((err) => { if (!ignore) setError(err.message); }); return () => { ignore = true; }; }, [id]);
    if (!bilet && !error) return <div className={styles.message}><p className="info" data-testid="loading">Se încarcă detaliile biletului...</p></div>;
    if (error || !bilet) return <div className={styles.message}><section className="panel"><p className="error" data-testid="error">Biletul nu a putut fi încărcat: {error ?? "Bilet inexistent."}</p><Link to="/" className={styles.backLink}>Înapoi la bilete</Link></section></div>;
    async function salveaza(date) { const actualizat = await updateBilet(id, date); setBilet(actualizat); setEditare(false); }
    async function sterge() { if (!window.confirm("Sigur vrei să ștergi acest bilet?")) return; try { await deleteBilet(id); navigate("/"); } catch (err) { setError(err.message); } }
    return <div className={styles.container}><section className={`panel ${styles.card}`} data-testid="detail"><Link to="/" className={styles.backLink}>Înapoi la bilete</Link>{editare ? <><h2>Editează biletul</h2><BiletForm categorii={categorii} initial={bilet} onSubmit={salveaza} submitLabel="Salvează" resetDupaSalvare={false} arataStatus /><button type="button" onClick={() => setEditare(false)}>Renunță</button></> : <><h2 className={`${styles.title} ${bilet.gata ? styles.done : ""}`} data-testid="detail-title">{bilet.titlu}</h2><div className={styles.badgeWrapper}><span className={`badge badge-${bilet.tip}`}>{ETICHETE_TIP[bilet.tip] ?? bilet.tip}</span></div><dl className={styles.details}><dt>Sală</dt><dd>{bilet.sala}</dd><dt>Ora proiecției</dt><dd>{bilet.ora}</dd><dt>Loc</dt><dd>{bilet.loc}</dd><dt>Tipul proiecției</dt><dd>{bilet.proiectie}</dd><dt>Categorie</dt><dd>{bilet.categorie_nume ?? "Fără categorie"}</dd><dt>Stare</dt><dd>{bilet.gata ? "Vândut" : "Disponibil"}</dd><dt>ID bilet</dt><dd>{bilet.id}</dd><dt>Creat</dt><dd>{bilet.created_at ? new Date(bilet.created_at).toLocaleString("ro-RO") : "-"}</dd></dl><div><button type="button" onClick={() => setEditare(true)} data-testid="detail-edit">Editează</button><button type="button" className="btn-danger" onClick={sterge} data-testid="detail-delete">Șterge</button></div>{error && <p className="error" data-testid="error">{error}</p>}</>}</section></div>;
}
