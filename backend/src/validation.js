const TIPURI = ["standard", "vip", "student"];
const PROIECTII = ["2D", "3D", "IMAX"];
const TITLU_MAX = 100;

export function parseId(value) {
    if (typeof value === "string" && /^[1-9]\d*$/.test(value)) {
        value = Number(value);
    }

    return Number.isSafeInteger(value) && value > 0 ? value : null;
}

export function valideazaBilet(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (body === null || typeof body !== "object" || Array.isArray(body)) {
        erori.push("Corpul cererii trebuie să fie un obiect JSON");
        return { erori, date };
    }

    if (!partial || Object.hasOwn(body, "titlu")) {
        const titlu = typeof body.titlu === "string" ? body.titlu.trim() : "";
        if (!titlu) {
            erori.push("Titlul filmului este obligatoriu");
        } else if (titlu.length > TITLU_MAX) {
            erori.push(`Titlul poate avea maximum ${TITLU_MAX} de caractere`);
        } else {
            date.titlu = titlu;
        }
    }

    if (!partial || Object.hasOwn(body, "tip")) {
        if (TIPURI.includes(body.tip)) {
            date.tip = body.tip;
        } else {
            erori.push("Tipul biletului trebuie să fie standard, vip sau student");
        }
    }

    if (!partial || Object.hasOwn(body, "sala")) {
        let sala = body.sala;
        if (typeof sala === "string" && /^\d+$/.test(sala.trim())) {
            sala = Number(sala.trim());
        }
        if (Number.isInteger(sala) && sala >= 1 && sala <= 20) {
            date.sala = sala;
        } else {
            erori.push("Sala trebuie să fie un număr întreg între 1 și 20");
        }
    }

    if (!partial || Object.hasOwn(body, "ora")) {
        if (typeof body.ora === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(body.ora)) {
            date.ora = body.ora;
        } else {
            erori.push("Ora trebuie să fie o oră validă în format HH:MM");
        }
    }

    if (!partial || Object.hasOwn(body, "loc")) {
        const loc = typeof body.loc === "string" ? body.loc.trim() : "";
        if (/^[A-Za-z]\d{1,3}$/.test(loc)) {
            date.loc = loc.toUpperCase();
        } else {
            erori.push("Locul trebuie să fie de forma A12 sau B07");
        }
    }

    if (!partial || Object.hasOwn(body, "proiectie")) {
        if (PROIECTII.includes(body.proiectie)) {
            date.proiectie = body.proiectie;
        } else {
            erori.push("Tipul proiecției trebuie să fie 2D, 3D sau IMAX");
        }
    }

    if (Object.hasOwn(body, "gata")) {
        if (typeof body.gata === "boolean") {
            date.gata = body.gata;
        } else {
            erori.push("Câmpul gata trebuie să fie true sau false");
        }
    } else if (!partial) {
        date.gata = false;
    }

    if (Object.hasOwn(body, "categorie_id")) {
        if (body.categorie_id === null || body.categorie_id === "") {
            date.categorie_id = null;
        } else if (parseId(body.categorie_id) !== null) {
            date.categorie_id = parseId(body.categorie_id);
        } else {
            erori.push("Categoria trebuie să fie un identificator întreg pozitiv sau null");
        }
    } else if (!partial) {
        date.categorie_id = null;
    }

    return { erori, date };
}
