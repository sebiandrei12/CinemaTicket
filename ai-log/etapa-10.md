# Etapa 10 - MariaDB și CRUD complet

Persistența biletelor a fost mutată din array-ul Express în MariaDB 11.4. Au fost create `docker-compose.yml`, `.env.example` și `database/schema.sql`, cu tabelele `users`, `categorii` și `bilete`, relațiile `ON DELETE CASCADE` și `ON DELETE SET NULL`, seed-ul celor șapte bilete și cinci categorii.

Backendul folosește `mysql2/promise` și un pool în `backend/src/db.js`. Rutele CRUD folosesc interogări parametrizate, filtrează utilizatorul demo cu ID 1, normalizează booleanul și ora și aduc categoria prin `LEFT JOIN`. `GET /categorii` este în `backend/src/routes/categorii.js`, iar eroarea de cheie străină este convertită în HTTP 400 în middleware-ul din `app.js`.

Frontendul reutilizează `BiletForm` pentru adăugare și editare. `BiletDetaliuPage` permite PATCH, anulare și DELETE cu confirmare. `tw.json` include `categories` și `categorie_id`.

Verificări efective: `backend npm test` - 3 teste trecute, `frontend npm run build` - trecut, `docker compose config` - trecut. `frontend npm run lint` se reexecută după ultima modificare. MariaDB, persistența reală și UI în browser rămân neverificate fără Docker Desktop/browser disponibil. Nu au fost executate comenzi Git de scriere sau publicare.

Autentificarea JWT este rezervată Etapei 11. Publicarea GitHub este `PENDING - publicare manuală`.
