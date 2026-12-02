# Etapa 9 – Backend propriu cu Node.js și Express

## Utilizarea Codex

Codex a analizat proiectul local, cerințele utilizatorului și cele 12 pagini ale ghidului oficial „Etapa 9: Backend propriu (Node.js și Express)”. A implementat API-ul, a migrat datele demonstrative, a rulat testele HTTP și verificările în Chrome și a actualizat documentația. Instrucțiunile utilizatorului rezervă publicarea și checklistul cu permalinkuri pentru sesiunea de predare.

## Implementare

- Exemplul TaskFlow din ghid a fost adaptat la schema CinemaTicket. Routerul `routes/bilete.js` implementează resursa `/bilete`, iar funcția `valideazaBilet()` folosește tipurile de bilet și proiecție din formularul React.
- La POST, serverul verifică toate datele, generează ID-ul și completează `gata: false` când câmpul lipsește. PATCH verifică doar câmpurile trimise. Lista albă permite numai câmpurile din model, iar `parseId()` acceptă identificatori întregi pozitivi siguri, în reprezentare zecimală neambiguă.
- Sala este normalizată la număr, inclusiv pentru valoarea `"4"` din `tw.json`. Titlul este curățat de spațiile marginale, locul este normalizat la majusculă, iar ora este verificată în format `HH:MM`.
- `app.js` înscrie CORS și parserul JSON înaintea rutelor. `/health` răspunde cu HTTP 200. Rutele necunoscute și erorile folosesc `{ "error": "..." }`. JSON-ul cu sintaxă incorectă produce 400, iar o excepție neașteptată produce 500 și mesajul public generic „Eroare internă”.
- `server.js` pornește ascultarea și încarcă fișierul local opțional `.env`. Portul implicit este 3001, iar originea permisă implicit este `http://localhost:5173`.
- Cele șapte bilete din `frontend/db.json` au fost verificate câmp cu câmp prin GET înainte de eliminarea fișierului. Față de cele șase exemple descrise inițial, sursa locală conținea biletul Barbie (ID 7), iar Inception (ID 5) era disponibil. Ambele diferențe au fost preluate.
- React păstrează funcțiile din `src/api.js` și configurarea `VITE_API_URL`. Clientul afișează mesajul serverului pentru răspunsurile de eroare. Pagina Despre identifică Express 5 ca backendul curent.

## Fișiere

- Create în `backend/` – `.env.example`, `.gitignore`, `package.json`, `package-lock.json`, `src/app.js`, `src/server.js`, `src/validation.js`, `src/routes/bilete.js` și `test/bilete.test.js`.
- Creat – `ai-log/etapa-09.md`.
- Modificate – `README.md`, `frontend/README.md`, `frontend/package.json`, `frontend/package-lock.json`, `frontend/src/api.js` și `frontend/src/pages/DesprePage.jsx`.
- Eliminat după verificarea migrării – `frontend/db.json`.

## Verificări locale

Mediul de testare a folosit Windows, Node.js 24.21.0 și npm 11.19.0.

| Comandă sau probă | Rezultat |
| --- | --- |
| Backend · `npm install` și `npm ci` | Instalare reușită. Lockfile-ul fixează Express 5.3.0 și cors 2.8.6. |
| Backend · `npm test` | 10 teste trecute, 0 eșuate și 0 omise. Testele au folosit servere temporare pe porturi libere și au citit datele de test din `tw.json`. |
| Backend · `npm start` și `npm run dev` | Ambele au pornit pe portul 3001. `GET /health` a returnat HTTP 200 și `{"status":"ok"}`. Scriptul de dezvoltare rulează `node --watch`. |
| Backend · configurare și repornire | Importul `app.js` s-a încheiat fără a porni un listener. Un `.env` temporar a configurat portul și originea CORS. Șase valori invalide pentru port au fost respinse. După repornire au reapărut cele șapte bilete inițiale, iar biletul de test creat înainte de repornire a returnat 404. |
| Frontend · `npm install` și `npm ci` | Instalarea a eliminat 127 de pachete din instalarea veche. Instalarea curată cu lockfile-ul actualizat a reușit. |
| Frontend · `npm run build` și `npm run lint` | Vite 8.3.4 a compilat 41 de module în 234 ms. ESLint a ieșit cu cod 0. |
| Chrome headless, Playwright, Vite la `localhost:5173` | Pagina principală a afișat 7 bilete și 6 disponibile. Au trecut validarea titlului și locului, POST 201, GET 200, PATCH 200 și DELETE 204, cu verificări după refresh. Au fost verificate detaliile, mesajul „Biletul nu există”, pagina Despre, pagina 404, navigarea fără reîncărcarea documentului, ambele teme, stilurile de modul și atributele `data-testid` folosite de flux. |
| Chrome headless, build servit prin `npm run preview` | Lista și detaliile biletului Avatar au fost încărcate din Express. Consola browserului a raportat 0 erori CORS atât cu Vite dev, cât și cu preview. |

Testele HTTP includ răspunsurile pentru un obiect gol, titlu gol și fiecare câmp invalid, ID-uri invalide sau inexistente, răspunsul fără corp la DELETE, o rută necunoscută, JSON invalid, răspunsul 500 generic și cererile preflight pentru POST și PATCH.

## Probleme și corecții

- Cache-ul npm implicit și accesul la registru au fost restricționate inițial. Am folosit un cache temporar și am rulat descărcările npm cu acces aprobat. Lockfile-urile au fost apoi verificate prin `npm ci`.
- Scriptul de browser a avut nevoie de oprirea explicită a proceselor Node copil pe Windows după închiderea lansatoarelor npm. Procesele temporare de test au fost închise.
- Modificarea locală preexistentă din `frontend/src/pages/DesprePage.module.css` adaugă spații pe ultima linie. `git diff --check` o semnalează. Fișierul a fost păstrat exact cum era.

## Limite și publicare

Stocarea în array păstrează modificările cât timp rulează procesul Express. Etapa 10 va introduce persistența în MariaDB.

S9-R7 este **PENDING – publicare manuală**. Codul și documentația sunt salvate local. Nu au fost executate commituri sau push-uri.
