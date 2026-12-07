
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const TOKEN_KEY = "cinematicket_token";
let unauthorizedHandler = null;

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => { if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY); };
export const setUnauthorizedHandler = (handler) => { unauthorizedHandler = handler; };

// Funcție comună pentru toate cererile HTTP
async function request(path, options = {}) {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers
        }
    });

    if (!res.ok) {
        if (res.status === 401 && !path.startsWith("/auth/login") && !path.startsWith("/auth/register")) {
            setToken(null);
            unauthorizedHandler?.();
        }
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || `Eroare server: ${res.status}`);
    }

    return res.status === 204 ? null : res.json();
}

export async function login(email, parola) { const result = await request("/auth/login", { method: "POST", body: JSON.stringify({ email, parola }) }); setToken(result.token); return result; }
export async function register(nume, email, parola) { const result = await request("/auth/register", { method: "POST", body: JSON.stringify({ nume, email, parola }) }); setToken(result.token); return result; }
export function fetchMe() { return request("/auth/me"); }

// GET - Preia toate biletele
export function fetchBilete() {
    return request("/bilete");
}

// GET - Preia un singur bilet după ID (Etapa 8)
export function fetchBilet(id) {
    return request(`/bilete/${encodeURIComponent(id)}`);
}

// POST - Adaugă un bilet nou
export function createBilet(bilet) {
    return request("/bilete", {
        method: "POST",
        body: JSON.stringify(bilet)
    });
}

// PATCH - Modifică starea unui bilet
export function updateBilet(id, changes) {
    return request(`/bilete/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
    });
}

// DELETE - Șterge un bilet
export function deleteBilet(id) {
    return request(`/bilete/${id}`, {
        method: "DELETE"
    });
}

export function fetchCategorii() {
    return request("/categorii");
}
