import { useEffect, useState } from "react";
import TicketList from "../components/TicketList.jsx";
import BiletForm from "../components/BiletForm.jsx";
import { createBilet, deleteBilet, fetchBilete, fetchCategorii, updateBilet } from "../api.js";
import styles from "./BiletePage.module.css";

export default function BiletePage() {
    const [bilete, setBilete] = useState([]); const [categorii, setCategorii] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(null);
    useEffect(() => { let ignore = false; Promise.all([fetchBilete(), fetchCategorii()]).then(([tickets, categories]) => { if (!ignore) { setBilete(tickets); setCategorii(categories); } }).catch((err) => { if (!ignore) setError(err.message); }).finally(() => { if (!ignore) setLoading(false); }); return () => { ignore = true; }; }, []);
    async function handleAdd(bilet) { const created = await createBilet(bilet); setBilete((prev) => [...prev, created]); }
    async function handleToggle(id) { try { const bilet = bilete.find((item) => item.id === id); const actualizat = await updateBilet(id, { gata: !bilet.gata }); setBilete((prev) => prev.map((item) => item.id === id ? actualizat : item)); } catch (err) { setError(err.message); } }
    async function handleDelete(id) { try { await deleteBilet(id); setBilete((prev) => prev.filter((item) => item.id !== id)); } catch (err) { setError(err.message); } }
    const active = bilete.filter((bilet) => !bilet.gata).length;
    return <div className={styles.container}><section className={`panel ${styles.section}`}><h2>Adaugă bilet</h2><BiletForm categorii={categorii} onSubmit={handleAdd} /></section><section className={`panel ${styles.section}`}><h2>Biletele mele</h2><p className={styles.count}>{bilete.length} bilete, dintre care {active} disponibile</p>{loading && <p className="info" data-testid="loading">Se încarcă biletele...</p>}{error && <p className="error" data-testid="error">Nu am putut efectua operația: {error}</p>}{!loading && <TicketList bilete={bilete} onToggle={handleToggle} onDelete={handleDelete} />}</section></div>;
}
