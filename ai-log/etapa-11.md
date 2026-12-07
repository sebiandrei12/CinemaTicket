# Etapa 11 - Autentificare JWT

Etapa 11 a fost implementată local peste baza MariaDB și CRUD-ul Etapei 10. Backendul a primit `bcryptjs`, `jsonwebtoken`, rutele `POST /auth/register`, `POST /auth/login`, `GET /auth/me` și middleware-ul `requireAuth`. Parolele sunt hash-uite cu bcrypt cost 10, iar răspunsurile nu includ parola sau hash-ul. JWT-urile HS256 includ `sub` și `email`, folosesc `JWT_SECRET` și expirarea configurată.

Rutele `/bilete` folosesc exclusiv `req.user.id` pentru listare, creare, editare și ștergere. Nu mai există `DEMO_USER_ID`, iar un utilizator primește 404 pentru biletul altui utilizator. Schema seed creează Ana Demo și Bogdan Demo cu hash-uri bcrypt și împarte cele șapte bilete între ei.

Frontendul a primit `AuthContext`, `ProtectedRoute`, LoginPage, RegisterPage și stilurile comune. Tokenul este păstrat în localStorage cu cheia `cinematicket_token`, trimis automat în Authorization Bearer, iar un 401 șterge sesiunea și redirecționează prin starea aplicației. Layout afișează utilizatorul și logout-ul.

Verificări efective: MariaDB 11.4 pornită și healthy prin Docker Compose, backend pornit, login Ana 200, `/auth/me` 200, lista Anei cu 4 bilete, lista lui Bogdan cu 3 bilete, acces Bogdan la biletul Anei 404, acces fără token 401, frontend lint trecut, frontend build trecut, backend 5 teste trecute. Testarea completă în browser nu a fost executată automat.

Nu au fost executate comenzi `git add`, `git commit` sau `git push`. Secretul JWT local nu este inclus în documentație și este exclus prin `.gitignore`. JWT este păstrat în localStorage conform cerinței profesorului, cu riscul cunoscut al expunerii la XSS. Etapa 12 rămâne pentru o etapă ulterioară.
