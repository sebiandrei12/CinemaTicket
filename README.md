# CinemaTicket

CinemaTicket is a web application for managing cinema tickets. It allows users to view movie tickets, check their availability, mark tickets as sold or available, create new tickets and delete existing tickets.

The project is developed in stages for the Web Technologies course at POLITEHNICA Bucharest.

The application started as a static HTML/CSS mockup, continued with JavaScript data logic and was then migrated to React with Vite.

Stage 6 introduced a REST API using `json-server`. Stage 7 added a controlled form, validation and persistent CRUD operations. Stage 8 added React Router navigation, a ticket-detail page and CSS Modules.

Stage 9 replaced the mock API with a Node.js and Express 5 backend.

## Stage 10: MariaDB and full CRUD

Etapa 10 mută persistența în MariaDB 11.4, pornită prin `docker compose up -d`. Schema din `database/schema.sql` conține tabelele `users`, `categorii` și `bilete`, relațiile cerute și seed-ul celor șapte bilete istorice. Backendul folosește un pool `mysql2/promise`, utilizatorul demonstrativ cu ID 1, interogări parametrizate și `LEFT JOIN` pentru numele categoriei. Endpointul `GET /categorii` alimentează selectorul din formular.

Formularul React este reutilizabil pentru adăugare și editare. Pagina de detalii permite editarea, anularea și ștergerea cu confirmare. Datele persistă în volumul Docker `db_data`. Configurația se copiază din `.env.example` în `.env` și din `backend/.env.example` în `backend/.env`. Verificările locale sunt documentate în `ai-log/etapa-10.md`. Publicarea GitHub rămâne manuală.

### Stage 10 verification checklist

| Cerință | Stare | Dovadă |
| --- | --- | --- |
| S10-R1 - Schema relațională | NEVERIFICAT | [schema.sql](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/database/schema.sql) |
| S10-R2 - Persistență | NEVERIFICAT | [docker-compose.yml](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/docker-compose.yml) |
| S10-R3 - Categorii și LEFT JOIN | IMPLEMENTAT LOCAL | [rutele backend](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/backend/src/routes/bilete.js) |
| S10-R4 - CRUD din interfață | IMPLEMENTAT LOCAL | [pagina de detalii](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/frontend/src/pages/BiletDetaliuPage.jsx) |
| S10-R5 - SQL parametrizat | IMPLEMENTAT LOCAL | [rutele backend](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/backend/src/routes/bilete.js) |
| S10-R6 - Configurație securizată | IMPLEMENTAT | [.gitignore](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/.gitignore) |
| S10-R7 - Docker și resetare | NEVERIFICAT | [docker-compose.yml](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/docker-compose.yml) |
| S10-R8 - README și jurnal AI | IMPLEMENTAT | [ai-log/etapa-10.md](https://github.com/sebiandrei12/CinemaTicket/blob/b0a7a40/ai-log/etapa-10.md) |
| S10-R9 - Publicare GitHub | PENDING | Publicarea implementării a fost făcută în `b0a7a40`; checklistul se publică separat |

## Stage 11: authentication

Etapa 11 adaugă conturi CinemaTicket, înregistrare, login și logout. Backendul folosește `bcryptjs` cu cost 10 pentru parole și `jsonwebtoken` pentru tokenuri HS256. Secretul `JWT_SECRET` este obligatoriu, are minimum 32 de caractere și este păstrat numai în `backend/.env`, exclus prin `.gitignore`. Rutele publice sunt `POST /auth/register`, `POST /auth/login` și `GET /health`. `GET /auth/me` și toate operațiile `/bilete` folosesc middleware-ul `requireAuth`.

Proprietatea biletelor este determinată exclusiv de `req.user.id` extras din token. Fiecare utilizator vede și modifică numai propriile bilete. Accesul la biletul altui utilizator răspunde cu 404. Frontendul păstrează tokenul în `localStorage` sub cheia `cinematicket_token`, validează sesiunea prin `/auth/me`, folosește `AuthContext` și `ProtectedRoute`, iar Layout afișează utilizatorul și butonul de logout. Login și Register păstrează designul CinemaTicket și rutele publice `/login`, `/register`, `/despre`.

Pentru pornire, configurează `backend/.env` după `backend/.env.example`, pornește `docker compose up -d`, apoi rulează backendul și frontendul ca în etapele anterioare. Verificările efectuate sunt documentate în `ai-log/etapa-11.md`. Etapa 11 este implementată local, iar publicarea GitHub rămâne `PENDING - publicare manuală`.

### Stage 11 verification checklist

| Cerință | Stare | Dovadă |
| --- | --- | --- |
| S11-R1 - Register și bcrypt | PASS | [auth routes](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/routes/auth.js) |
| S11-R2 - Login invalid | PASS | [auth routes](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/routes/auth.js) |
| S11-R3 - Rute protejate | PASS | [requireAuth](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/middleware/auth.js) |
| S11-R4 - Date separate | PASS | [bilete routes](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/routes/bilete.js) |
| S11-R5 - Protecția biletelor altui utilizator | PASS | [bilete routes](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/routes/bilete.js) |
| S11-R6 - `user_id` din token | PASS | [bilete routes](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/backend/src/routes/bilete.js) |
| S11-R7 - Sesiune și logout | IMPLEMENTAT LOCAL | [AuthContext și Layout](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/frontend/src/auth/AuthContext.jsx) |
| S11-R8 - README și AI Log | PASS | [AI log](https://github.com/sebiandrei12/CinemaTicket/blob/cd8c236/ai-log/etapa-11.md) |
| S11-R9 - Publicare GitHub | PENDING | Checklistul se publică în al doilea commit |

## Data model

The current ticket objects use the following fields:

| Field | Type | Notes |

| --- | --- | --- |

| `id` | number | Unique ticket identifier generated by the server |

| `titlu` | string | Movie title |

| `gata` | boolean | `false` = available, `true` = sold |

| `tip` | string | `standard`, `vip`, `student` |

| `sala` | number | Cinema hall number |

| `ora` | string | Screening time, e.g. `19:30` |

| `loc` | string | Seat, e.g. `A12` |

| `proiectie` | string | `2D`, `3D`, `IMAX` |

The broader CinemaTicket concept also includes films, cinema halls, screenings, customers, employees and tickets. These are conceptual entities; the current React implementation manages a list of ticket objects, not a relational database.

### Sample data used across the stages

The original three tickets were:

1. Avatar — available, Standard, Hall 4, 19:30, A12, 2D.

2. Oppenheimer — sold, VIP, Hall 2, 21:00, B07, IMAX.

3. Dune: Part Two — available, Student, Hall 1, 18:00, C15, 3D.

The initial dataset had **3 tickets, of which 2 were available**.

In Stage 6, two additional tickets were introduced:

4. Interstellar — available, Standard, Hall 3, 20:00, D08, IMAX.

5. Inception — sold, VIP, Hall 5, 22:00, E10, 2D.

The initial Stage 6 API dataset therefore contained **5 tickets, of which 3 were available**.

Stage 7 stored changes in `frontend/db.json`. Stage 9 migrated the seven local tickets to the Express seed data, including Titanic and Barbie and the updated availability of Inception. A fresh server starts with seven tickets, six of which are available.

## Project structure

```text

CinemaTicket/

├── ai-log/

│   ├── etapa-01.md

│   ├── etapa-02.md

│   ├── etapa-03.md

│   ├── etapa-04.md

│   ├── etapa-05.md

│   ├── etapa-06.md

│   ├── etapa-07.md
│   ├── etapa-08.md

│   └── etapa-09.md

├── backend/

│   ├── src/

│   │   ├── routes/bilete.js

│   │   ├── app.js

│   │   ├── server.js

│   │   └── validation.js

│   ├── test/bilete.test.js

│   ├── .env.example

│   ├── .gitignore

│   ├── package.json

│   └── package-lock.json

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   │   ├── BiletForm.jsx

│   │   │   ├── TicketCard.jsx

│   │   │   └── TicketList.jsx

│   │   ├── api.js

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── main.jsx

│   ├── .env.example

│   ├── index.html

│   ├── package.json

│   ├── package-lock.json

│   └── README.md

├── mockup/

├── tw.json

└── README.md

```

The `mockup/` directory preserves the earlier HTML/CSS/JavaScript implementation.

The `frontend/` directory contains the current React application.

The root `tw.json` file provides information required by the automated verification introduced in Stage 7.

## Stage 1: Static mockup

Stage 1 introduced a static interface for CinemaTicket using semantic HTML and CSS.

The original interface displayed the application header, a demonstration form, a ticket counter and three sample ticket cards.

The sold ticket had a different visual appearance from available tickets.

The styling used:

- CSS Grid and Flexbox.

- Hover effects.

- Visible keyboard focus.

- CSS variables.

- Responsive design.

- Light and dark themes.

The initial two-column layout switched to a single column on screens up to 700px wide.

The original implementation is preserved in `mockup/`.

The interface was opened and checked using Live Server.

AI documentation: [`ai-log/etapa-01.md`](ai-log/etapa-01.md).

## Stage 2: Data logic

Stage 2 added JavaScript logic without DOM manipulation.

The file `mockup/cinema.js` contains the ticket data and functions for reading and modifying the list.

The implementation includes:

- Listing movie titles.

- Counting available tickets.

- Searching tickets by title or ID.

- Adding tickets with validation.

- Generating unique identifiers.

- Changing ticket status.

- Deleting tickets.

- Performing immutable array updates.

The functions use `map()`, `filter()`, `find()` and `reduce()`.

They return new arrays rather than directly mutating the original array.

JavaScript functions were verified through browser console tests.

### Stage 2: Verification Checklist

| ID | Requirement | Where (permalink) | How to check |

| --- | --- | --- | --- |

| S2-R1 | JavaScript linked, console output on page load | [Historical index.html](https://github.com/sebiandrei12/CinemaTicket/blob/bfb2af8/index.html) | Open the Stage 2 HTML page and press F12 |

| S2-R2 | At least 3 items with ID, title, state and type | [Historical cinema.js](https://github.com/sebiandrei12/CinemaTicket/blob/bfb2af8/cinema.js) | Inspect the initial ticket array |

| S2-R3 | List, count, search, add, toggle and delete functions | [Historical cinema.js](https://github.com/sebiandrei12/CinemaTicket/blob/bfb2af8/cinema.js) | Inspect the functions and console output |

| S2-R4 | Adding rejects an empty title and invalid type | [Historical cinema.js](https://github.com/sebiandrei12/CinemaTicket/blob/bfb2af8/cinema.js) | Inspect validation and run invalid-input tests |

| S2-R5 | Original array remains unchanged after adding | [Historical cinema.js](https://github.com/sebiandrei12/CinemaTicket/blob/bfb2af8/cinema.js) | Compare original and returned arrays |

| S2-R6 | README Stage 2 section and AI log | [Stage 2 AI log](https://github.com/sebiandrei12/CinemaTicket/blob/43fab0e/ai-log/etapa-02.md) | Read project documentation |

| S2-R7 | Stage 2 commit published | [Commit history](https://github.com/sebiandrei12/CinemaTicket/commits/main/) | Locate the Stage 2 commit |

## Stage 3: Vite and React project

CinemaTicket was migrated to React using Vite.

The React application is located in `frontend/`, while the earlier static version remains in `mockup/`.

In Stage 3, `frontend/src/App.jsx` defined three example tickets and displayed:

- The CinemaTicket application name.

- The total number of tickets.

- The number of available tickets.

- The ticket data in JSON format as a temporary development view.

`frontend/src/main.jsx` mounted the React application.

The original CSS styling was reused in `frontend/src/App.css`.

`npm run dev` and `npm run build` were checked successfully.

The temporary JSON display was replaced by ticket cards in Stage 4.

### Stage 3: Verification Checklist

| ID | Requirement | Where | How to check |

| --- | --- | --- | --- |

| S3-R1 | Vite development server starts | `frontend/package.json` | Run `npm install` and `npm run dev` |

| S3-R2 | App title and available-ticket counter | Stage 3 version of `App.jsx` | Inspect historical Stage 3 code |

| S3-R3 | Sample data displayed as JSON | Stage 3 version of `App.jsx` | Inspect historical implementation |

| S3-R4 | Original CSS styles reused | `frontend/src/App.css` | Compare styling |

| S3-R5 | Production build succeeds | `frontend/` | Run `npm run build` |

| S3-R6 | README and AI log updated | [`ai-log/etapa-03.md`](ai-log/etapa-03.md) | Read documentation |

| S3-R7 | Stage 3 published | [Commit history](https://github.com/sebiandrei12/CinemaTicket/commits/main/) | Locate the Stage 3 commit |

AI documentation: [`ai-log/etapa-03.md`](ai-log/etapa-03.md).

## Stage 4: Components rendered from data

Stage 4 replaced the temporary JSON display with reusable React components.

Two components were introduced:

- `TicketList.jsx` receives the list through the `bilete` prop and uses `map()` to render a `TicketCard`.

- `TicketCard.jsx` receives one ticket object and displays its information.

The data flow is:

`App.jsx → TicketList.jsx → TicketCard.jsx`

Each ticket card uses a stable unique React key:

```jsx

key={bilet.id}

```

The application displays a message when the ticket list is empty:

`Nu există niciun bilet.`

The `gata` property determines whether a ticket is sold or available.

A sold ticket has different styling from an available ticket.

### Stage 4: Verification Checklist

| ID | Requirement | Where | How to check |

| --- | --- | --- | --- |

| S4-R1 | Reusable components | `TicketList.jsx`, `TicketCard.jsx` | Inspect both components |

| S4-R2 | Data passed through props | `App.jsx`, `TicketList.jsx` | Inspect component props |

| S4-R3 | Rendering with `map()` and unique keys | `TicketList.jsx` | Inspect the mapping |

| S4-R4 | Empty list handled | `TicketList.jsx` | Inspect empty-list rendering |

| S4-R5 | Different styles for sold tickets | `TicketCard.jsx`, `App.css` | Inspect status styling |

| S4-R6 | README and AI documentation | [`ai-log/etapa-04.md`](ai-log/etapa-04.md) | Read documentation |

| S4-R7 | Stage 4 published | [Commit history](https://github.com/sebiandrei12/CinemaTicket/commits/main/) | Locate the Stage 4 commit |

AI conversation: [React components, props and list rendering](https://chatgpt.com/share/6ad5e16a-05b8-83eb-abf4-98dadacd8be8).

## Stage 5: Local state and events

Stage 5 made CinemaTicket interactive using React `useState` and event handlers.

Users could change ticket availability, delete tickets and switch between light and dark themes.

### React state

The initial list of tickets was stored using:

```jsx

const [bilete, setBilete] = useState(BILETE_INITIALE);

```

React automatically re-rendered the interface after state changes.

In Stage 6, this initial state was changed to `useState([])` because tickets started loading from the API.

### Ticket status

The `handleToggle(id)` function updated a ticket using `map()` and inverted its `gata` value.

The card styling and available-ticket counter were updated automatically.

### Deleting tickets

The `handleDelete(id)` function removed a selected ticket using `filter()`.

The list was updated without directly mutating the React state.

### Derived counters

The number of available tickets was calculated using:

```jsx

const active = bilete.filter((bilet) => !bilet.gata).length;

```

The counter was derived directly from the ticket list rather than being stored separately.

### Light and dark mode

The theme was managed with `useState`.

The initial preference was determined using:

```javascript

window.matchMedia("(prefers-color-scheme: dark)")

```

The application applied the selected theme through:

```javascript

document.documentElement.dataset.theme

```

The theme button used `aria-pressed` for accessibility.

### Stage 5 limitations

Ticket changes were stored only in React state.

Refreshing the page restored the original ticket list.

Persistent server-side changes were introduced in Stage 7.

### Stage 5: Verification Checklist

| ID | Requirement | Where | How to check |

| --- | --- | --- | --- |

| S5-R1 | Ticket list managed with `useState` | Stage 5 `App.jsx` | Inspect state declaration |

| S5-R2 | Ticket status updated | `App.jsx`, `TicketCard.jsx` | Toggle a ticket |

| S5-R3 | Immutable updates | `App.jsx` | Inspect `map()` and `filter()` |

| S5-R4 | Delete button removes ticket | `TicketCard.jsx` | Delete a ticket |

| S5-R5 | Counters update automatically | `App.jsx` | Change status or delete |

| S5-R6 | Theme switching | `App.jsx`, `App.css` | Toggle the theme |

| S5-R7 | README and AI log | [`ai-log/etapa-05.md`](ai-log/etapa-05.md) | Read documentation |

| S5-R8 | Stage 5 published | [Commit history](https://github.com/sebiandrei12/CinemaTicket/commits/main/) | Locate the Stage 5 commit |

AI conversation: [Stage 5 — local state and events](https://chatgpt.com/share/6adf2cde-50a4-83eb-afec-ca32540fb8dd).

## Stage 6: Data from a mock API

Stage 6 moved the ticket data from React source code into `frontend/db.json` and loaded it through a local REST API.

The API was implemented using `json-server@0.17.4`.

### API configuration

The mock server ran on port `3001`.

Endpoint:

`http://localhost:3001/bilete`

The Stage 6 `frontend/package.json` included this command:

```json

"api": "json-server --watch db.json --port 3001"

```

The application uses `VITE_API_URL` to configure the API address.

The default address is:

`http://localhost:3001`

### Fetching ticket data

The `fetchBilete()` function retrieves tickets from the server.

The original Stage 6 implementation was:

```javascript

export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export async function fetchBilete() {

  const res = await fetch(`${API_URL}/bilete`);

  if (!res.ok) {

    throw new Error(`Eroare server: ${res.status}`);

  }

  return res.json();

}

```

In Stage 7, this implementation was expanded with the common `request()` helper and additional CRUD functions.

### React useEffect

The application uses `useEffect` to load ticket data when the component mounts.

The ticket list starts empty:

```jsx

const [bilete, setBilete] = useState([]);

```

Loading and error states are handled separately.

The effect cleanup uses an `ignore` flag to avoid state updates after cleanup.

### Application states

Three situations are handled:

1. Loading — displays a loading message.

2. Success — displays tickets.

3. Error — displays a message if loading fails.

### Stage 6 limitations

Ticket status changes and deletions were still local to React state.

Refreshing the page loaded the original API data.

Persistent modifications were implemented in Stage 7.

### Stage 6: Verification

The following checks were completed:

- The API started successfully.

- JSON was accessible at `/bilete`.

- React loaded the five initial tickets.

- The header displayed three available tickets.

- Deleting a ticket updated the interface.

- Refreshing restored the original API list.

Separate loading-delay and API-error tests were not performed during the Stage 6 session.

### Stage 6: Verification Checklist

| ID | Requirement | Where (permalink) | How to check |

| --- | --- | --- | --- |

| S6-R1 | API starts and returns JSON | [package.json](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/package.json), [db.json](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/db.json) | Start API and open `/bilete` |

| S6-R2 | Data not hardcoded in React | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/src/App.jsx), [db.json](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/db.json) | Inspect code |

| S6-R3 | Loading message implemented | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/src/App.jsx) | Run with delayed API |

| S6-R4 | Error message implemented | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/src/App.jsx) | Stop API and refresh |

| S6-R5 | Fetch isolated in api.js | [api.js](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/src/api.js), [.env.example](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/frontend/.env.example) | Inspect API configuration |

| S6-R6 | README and AI documentation | [README.md](https://github.com/sebiandrei12/CinemaTicket/blob/1bd129a/README.md), [AI log](https://github.com/sebiandrei12/CinemaTicket/blob/e5910d5/ai-log/etapa-06.md) | Read documentation |

| S6-R7 | Stage 6 implementation published | [Stage 6 commit](https://github.com/sebiandrei12/CinemaTicket/commit/e5910d5) | Check commit |

Stage 6 implementation commit: [`e5910d5`](https://github.com/sebiandrei12/CinemaTicket/commit/e5910d5).

Stage 6 checklist commit: [`1bd129a`](https://github.com/sebiandrei12/CinemaTicket/commit/1bd129a).

AI documentation: [`ai-log/etapa-06.md`](ai-log/etapa-06.md).

## Stage 7: Form and validation

Stage 7 extends CinemaTicket with a controlled React form, input validation and persistent CRUD operations.

Users can create cinema tickets directly from the application without editing `db.json`.

Adding, updating and deleting tickets now use the REST API.

The central rule is:

**First the server confirms the operation, then React state is updated.**

### 7.1. Controlled form

A new component was created:

`frontend/src/components/BiletForm.jsx`

The form contains the following fields:

- Movie title (`titlu`).

- Ticket type (`tip`).

- Cinema hall (`sala`).

- Screening time (`ora`).

- Seat (`loc`).

- Screening format (`proiectie`).

All fields are controlled using React `useState`, `value` and `onChange`.

The form uses `e.preventDefault()` to prevent page reload on submission.

New tickets are created with `gata: false`.

Implementation:

[BiletForm.jsx – Stage 7](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx)

### 7.2. Input validation

The form validates all submitted data before making an HTTP request.

Validation rules:

- The movie title cannot be empty.

- The title has a maximum length of 100 characters.

- The ticket type must be `standard`, `vip` or `student`.

- The hall must be an integer between 1 and 20.

- The screening time must be in valid `HH:MM` format.

- The seat must follow a format such as `A12` or `B07`.

- The screening type must be `2D`, `3D` or `IMAX`.

When invalid input is detected, the form displays an error message directly on the page.

No browser `alert()` is used.

The title input uses `aria-invalid` to indicate validation errors.

Validation is performed before calling the API.

### 7.3. Preventing duplicate submissions

The form uses a submission state variable named `trimite`.

When a POST request is in progress:

- The submit button is disabled.

- The button displays `Se salvează...`.

- Additional submissions are prevented.

Form fields are cleared only after the server confirms successful creation.

If the API request fails, the values remain available for another attempt.

Implementation:

[BiletForm.jsx – submission handling](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx)

### 7.4. API implementation

All HTTP requests are centralized in:

`frontend/src/api.js`

A reusable `request()` function handles:

- Fetch requests.

- JSON headers.

- HTTP status verification.

- Response parsing.

- HTTP 204 responses without a body.

Functions implemented:

```javascript

fetchBilete()

createBilet(bilet)

updateBilet(id, changes)

deleteBilet(id)

```

### CRUD operations

| Operation | HTTP method | Endpoint | Function |

| --- | --- | --- | --- |

| Read tickets | GET | `/bilete` | `fetchBilete()` |

| Create ticket | POST | `/bilete` | `createBilet(bilet)` |

| Update ticket | PATCH | `/bilete/:id` | `updateBilet(id, changes)` |

| Delete ticket | DELETE | `/bilete/:id` | `deleteBilet(id)` |

Implementation:

[api.js – Stage 7](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/api.js)

### 7.5. React integration

The CRUD functions are integrated in:

`frontend/src/App.jsx`

Three handlers perform server operations:

- `handleAdd()` creates a ticket using POST.

- `handleToggle()` changes ticket availability using PATCH.

- `handleDelete()` deletes a ticket using DELETE.

On creation, the application uses the ticket object returned by the server.

The server generates the new identifier.

On PATCH, the updated object returned by the server replaces the existing object in React state.

On DELETE, the ticket is removed from React state after the server confirms deletion.

This prevents the UI from displaying changes that have not been saved.

Implementation:

[App.jsx – Stage 7](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/App.jsx)

### 7.6. Persistent changes

Ticket data is stored in:

`frontend/db.json`

The REST API is provided by `json-server`.

Changes performed in the application persist after refreshing the browser page.

This includes:

- Adding new tickets.

- Changing ticket status.

- Deleting tickets.

The application keeps the ticket counter synchronized with the current list.

### 7.7. Interface and styling

Stage 7 restores a two-column layout:

- Left panel: Add Ticket form.

- Right panel: Ticket list.

The layout becomes a single column on narrow screens.

The following features from earlier stages are preserved:

- Light and dark themes.

- Ticket status labels.

- Ticket type badges.

- Available-ticket counter.

- Sold-ticket styling.

- Delete buttons.

- Loading messages.

- Error messages.

New styling was added for:

- Form inputs.

- Select fields.

- Invalid inputs.

- Disabled submit buttons.

- Form error messages.

Implementation:

[App.css – Stage 7](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/App.css)

### 7.8. Automated verification

Stage 7 introduces the root-level file:

`tw.json`

Its configuration is:

```json

{

  "resource": "bilete",

  "title": "titlu",

  "done": "gata",

  "sample": {

    "tip": "standard",

    "sala": "4",

    "ora": "19:30",

    "loc": "A12",

    "proiectie": "2D"

  }

}

```

The `resource` field identifies the API endpoint.

The `title` field identifies the ticket title.

The `done` field identifies ticket availability status.

The `sample` object contains valid values for the remaining form fields.

Implementation:

[tw.json – Stage 7](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/tw.json)

### Required data-testid attributes

The application includes the attributes specified in the Stage 7 project guide.

| Attribute | Element |

| --- | --- |

| `form` | Ticket form |

| `form-title` | Movie title input |

| `form-tip` | Ticket type selector |

| `form-sala` | Hall input |

| `form-ora` | Screening time input |

| `form-loc` | Seat input |

| `form-proiectie` | Screening format selector |

| `form-submit` | Submit button |

| `form-error` | Form validation error |

| `item` | Ticket card |

| `item-title` | Movie title |

| `item-toggle` | Checkbox |

| `item-delete` | Delete button |

| `empty` | Empty-list message |

| `loading` | Loading message |

| `error` | Page error message |

Each ticket card also contains:

`data-id={bilet.id}`

The identifiers were inspected using the browser console.

### 7.9. Manual testing

The following checks were completed during Stage 7 development:

- The API started using `npm run api`.

- JSON data was available at `http://localhost:3001/bilete`.

- The React application started using `npm run dev`.

- The form and ticket list were displayed correctly.

- An invalid seat produced an inline validation error.

- A new ticket for Titanic was created.

- The new ticket remained after a browser refresh.

- Ticket modification and deletion were manually confirmed.

- The browser console returned 32 `data-testid` elements at the time of inspection.

- The application compiled successfully using `npm run build`.

Build result:

```text

vite v8.3.4 building client environment for production...

✓ 20 modules transformed.

✓ built in 258ms

```

Separate tests involving an unavailable API and delayed submissions have not yet been performed.

### Stage 7: Verification Checklist

| ID | Requirement | Where (permalink) | How to check |

| --- | --- | --- | --- |

| S7-R1 | Controlled form: `value` and `onChange` for each field | [BiletForm.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx) | Inspect each form input and select |

| S7-R2 | Empty title displays a validation error and no request is sent | [BiletForm.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx) | Submit an empty title and inspect Network |

| S7-R3 | Added ticket appears in the list and persists after refresh | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/App.jsx), [api.js](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/api.js) | Add a ticket, then refresh |

| S7-R4 | Toggle and delete operations persist after refresh | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/App.jsx), [api.js](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/api.js) | Toggle or delete, then refresh |

| S7-R5 | Submit button disabled during saving; form cleared only on success | [BiletForm.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx) | Test delayed POST and failed POST |

| S7-R6 | Root `tw.json` and required `data-testid` attributes | [tw.json](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/tw.json), [BiletForm.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/BiletForm.jsx), [TicketCard.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/TicketCard.jsx), [TicketList.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/src/components/TicketList.jsx) | Inspect selectors in browser console |

| S7-R7 | README Stage 7 section and AI log completed | [README.md](https://github.com/sebiandrei12/CinemaTicket/blob/main/README.md), [AI log](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/ai-log/etapa-07.md), [Frontend README](https://github.com/sebiandrei12/CinemaTicket/blob/c45fabe/frontend/README.md) | Read documentation |

| S7-R8 | Stage 7 implementation commit published on GitHub | [Stage 7 commit](https://github.com/sebiandrei12/CinemaTicket/commit/c45fabe) | Inspect GitHub commit history |

### Stage 7 publication

The implementation was published in the following commit:

[Stage 7: form and validation — c45fabe](https://github.com/sebiandrei12/CinemaTicket/commit/c45fabe)

The verification checklist is published separately in the commit named:

`Stage 7: checklist`

This separates the implementation from the final documentation containing permanent GitHub links.

AI documentation:

[`ai-log/etapa-07.md`](ai-log/etapa-07.md)
Stage 8: Routing and component styling
Stage 8 introduces client-side navigation with React Router and reorganizes the interface into dedicated pages and CSS Modules, while preserving the persistent CRUD functionality of Stage 7.
8.1. Routes and shared layout
frontend/src/main.jsx wraps the application in BrowserRouter. The route map in frontend/src/App.jsx uses a shared Layout component with NavLink, Outlet, and the light/dark theme toggle.
Route	Component	Purpose
/	BiletePage.jsx	Ticket form, list, counter and CRUD operations
/bilete/:id	BiletDetaliuPage.jsx	Individual ticket details
/despre	DesprePage.jsx	Application information
*	NotFoundPage.jsx	Application-level 404 page


The main navigation has data-testid="nav". The / NavLink uses the end prop to avoid also matching ticket-detail URLs.
8.2. Dynamic ticket details
TicketCard.jsx links each movie title to /bilete/${bilet.id} using Link with data-testid="item-link" (replacing the former item-title selector).

BiletDetaliuPage.jsx reads the ID using useParams() and loads the ticket using fetchBilet(id) from frontend/src/api.js. The API makes a GET request to /bilete/:id and checks HTTP errors.

A valid ticket displays its title, type, hall, screening time, seat, projection type, status and ID. The page exposes data-testid="detail" and data-testid="detail-title".

Loading is represented by data-testid="loading". An unknown ticket ID, such as /bilete/999, displays an API error with data-testid="error" and a link to the ticket list.

Unknown application paths, such as /ceva, render the dedicated 404 page with data-testid="not-found".
8.3. CSS Modules
Shared global variables, theme styles and common classes live in frontend/src/index.css. Page and component styles are isolated in:
- components/Layout.module.css
- components/BiletForm.module.css
- components/TicketCard.module.css
- components/TicketList.module.css
- pages/BiletePage.module.css
- pages/BiletDetaliuPage.module.css
- pages/DesprePage.module.css
- pages/NotFoundPage.module.css
Component JSX imports the relevant module and uses styles.className. The application preserves its responsive layout, light/dark themes, ticket-type badges and sold-ticket styling.
8.4. Regression and manual verification
The following checks were completed during Stage 8 development:
- The React frontend loaded the existing ticket list from the API.
- Navigation between Bilete and Despre worked without a document reload.
- Clicking Avatar opened its ticket-detail page and displayed the expected data.
- /ceva displayed the custom application 404 page.
- /bilete/999 displayed the API 404 error and a return link.
- document.querySelectorAll('[data-testid="nav"] a').length returned 2.
- document.querySelector('[data-testid="detail-title"]').textContent returned Avatar.
- CRUD regression checks covered POST, persistent GET after refresh, PATCH and DELETE.
- npm run build succeeded with Vite 8.3.4 (41 modules transformed).
- npm run lint reported no errors in the supplied terminal output.
Historical Stage 7 source references and selectors remain documented above. In the current Stage 8 implementation, the title selector is item-link, and the CRUD handlers have moved from App.jsx into pages/BiletePage.jsx.
Stage 8 publication
AI documentation: [`ai-log/etapa-08.md`](ai-log/etapa-08.md).

The Stage 8 verification checklist (S8-R1 to S8-R8), permanent source links and commit IDs will be added in a separate second commit, after the implementation commit is published. No unverified commit links are included here.

## Stage 9: own backend

The Express 5 API replaces the `json-server` mock used in Stages 6–8. The active frontend installation uses the same REST paths and reads the server's `error` message when a request fails.

- [`app.js`](backend/src/app.js) configures CORS and `express.json()`, mounts the ticket router and handles unknown routes and errors. It exports the Express app for testing.
- [`server.js`](backend/src/server.js) loads the optional backend `.env`, validates the port and starts the HTTP listener.
- [`routes/bilete.js`](backend/src/routes/bilete.js) implements CRUD over a JavaScript array and assigns IDs on the server.
- [`validation.js`](backend/src/validation.js) checks request bodies and IDs.

| Method | Path | Success | Result |
| --- | --- | --- | --- |
| GET | `/health` | 200 | `{"status":"ok"}` |
| GET | `/bilete` | 200 | All tickets |
| GET | `/bilete/:id` | 200 | One ticket |
| POST | `/bilete` | 201 | Created ticket with a server-generated ID |
| PATCH | `/bilete/:id` | 200 | Partially updated ticket |
| DELETE | `/bilete/:id` | 204 | Empty response body |

POST requires a trimmed title of 1–100 characters, a valid ticket type, a hall from 1 to 20, a time in `HH:MM`, a seat such as `A12` and a supported projection type. The hall accepts a number or a decimal digit string and is returned as a number. Seat letters are normalized to uppercase. `gata` defaults to `false` on POST and must be a boolean when supplied. PATCH validates only the supplied fields. Both writes use an explicit list of allowed properties and ignore any client-supplied ID.

Errors use the JSON shape `{"error":"..."}`. Invalid fields, IDs and malformed JSON return 400. A missing ticket or route returns 404. Unexpected server errors return 500 with a generic message, with details logged on the server.

The frontend runs at `http://localhost:5173`, the default origin allowed by CORS. Set `CORS_ORIGIN` to the exact frontend origin when using a different host or port. The backend defaults to port `3001`. Copy [`backend/.env.example`](backend/.env.example) to `backend/.env` to configure the backend, and set `VITE_API_URL` using [`frontend/.env.example`](frontend/.env.example) if the API address changes.

Ticket changes survive a browser refresh while Express is running. Restarting Express restores the original array and resets generated IDs to the next value after the largest seed ID. Stage 10 will move storage to MariaDB for persistence across restarts.

Run the [independent HTTP tests](backend/test/bilete.test.js) from the project root:

```bash
cd backend
npm ci
npm test
```

With the API running, use these smoke checks in Windows PowerShell:

```powershell
curl.exe -i http://localhost:3001/health
curl.exe -i -H "Origin: http://localhost:5173" http://localhost:3001/bilete
```

All 10 HTTP tests passed. The frontend build and lint checks also passed. In Chrome, the ticket list, form, CRUD, refresh, details and navigation worked with Express, with zero CORS errors. See the [Stage 9 AI log](ai-log/etapa-09.md) for the recorded results. The final checklist with commit permalinks will be added after manual publication of the implementation commit.

## Technologies used

- React Router.

- CSS Modules.

- HTML5.

- CSS3.

- JavaScript ES6+.

- JSX.

- React.

- Vite.

- Node.js and npm.

- React `useState`.

- React `useEffect`.

- Fetch API.

- Express 5 and cors. Stages 6–8 used json-server 0.17.4.

- Git and GitHub.

## How to run

### Stages 1 and 2: Static mockup

Open `mockup/index.html` using Live Server or directly in the browser.

Use the browser developer tools to inspect the JavaScript console tests.

### Current application

These commands were verified with Node.js 24. Start the API in the first terminal from the project root:

```bash
cd backend
npm ci
npm run dev
```

The API is available at `http://localhost:3001/bilete`. Use `npm start` in the same directory to run the backend without watch mode.

Start the React frontend in a second terminal from the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173/` while both processes are running.

### Frontend checks

From the `frontend` directory:

```bash
npm run build
npm run lint
```

Generated directories such as `node_modules/` and `dist/` should not be committed.

## AI usage

| Tool | Used for |

| --- | --- |

| ChatGPT | HTML structure, CSS Grid, Flexbox, responsive design and dark mode in Stage 1 |

| ChatGPT | JavaScript arrays, data manipulation, validation and console tests in Stage 2 |

| ChatGPT | React/Vite setup, project structure and counter calculation in Stage 3 |

| ChatGPT | React components, props, list rendering and conditional rendering in Stage 4 |

| ChatGPT | `useState`, immutable updates, event handlers, deletion and theme switching in Stage 5 |

| ChatGPT | `json-server`, `db.json`, `fetch`, `useEffect`, loading/error handling in Stage 6 |

| ChatGPT | Controlled forms, validation, HTTP CRUD operations, persistence, `tw.json` and test selectors in Stage 7 |

| ChatGPT | React Router routes, shared layout, dynamic details, CSS Modules and manual verification in Stage 8 |
| Codex | Express API, validation, migration of the local seed data, HTTP tests, browser verification and documentation in Stage 9 |

AI assistance is documented in the files `ai-log/etapa-01.md` through `ai-log/etapa-09.md`.

## Project status

- [x] Stage 1: Static HTML/CSS mockup.

- [x] Stage 2: JavaScript data logic.

- [x] Stage 3: Vite and React project.

- [x] Stage 4: Components rendered from data.

- [x] Stage 5: Local state and events.

- [x] Stage 6: Data from a mock API.

- [x] Stage 7: Form, validation and persistent CRUD.

- [x] Stage 8: Routing and detail page.

- [x] Stage 9: Own backend with Express.

- [ ] Stage 10: MariaDB persistence.

## Repository

[CinemaTicket on GitHub](https://github.com/sebiandrei12/CinemaTicket)



---

## Stage 8: Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | React Router installed and BrowserRouter configured | [package.json](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/package.json), [main.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/main.jsx) | Check react-router-dom dependency and BrowserRouter |
| S8-R2 | Routes for main page, ticket details, About and 404 | [App.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/App.jsx) | Inspect Routes and Route elements |
| S8-R3 | Shared Layout with NavLink, Outlet and navigation test ID | [Layout.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/components/Layout.jsx) | Navigate between Bilete and Despre; check data-testid="nav" |
| S8-R4 | Ticket title links to dynamic detail route | [TicketCard.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/components/TicketCard.jsx) | Click a movie title; check data-testid="item-link" |
| S8-R5 | Ticket details loaded with useParams and GET by ID; missing ID handled | [BiletDetaliuPage.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/pages/BiletDetaliuPage.jsx), [api.js](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/api.js) | Open /bilete/1 and /bilete/999 |
| S8-R6 | About page and custom 404 page implemented | [DesprePage.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/pages/DesprePage.jsx), [NotFoundPage.jsx](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/pages/NotFoundPage.jsx) | Open /despre and /ceva |
| S8-R7 | CSS Modules used for components and pages; global styles separated | [index.css](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/index.css), [Layout.module.css](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/components/Layout.module.css), [TicketCard.module.css](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/components/TicketCard.module.css), [BiletePage.module.css](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/src/pages/BiletePage.module.css) | Inspect CSS Modules imports and generated class names |
| S8-R8 | Documentation, AI log, tests and implementation published | [Root README](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/README.md), [Frontend README](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/frontend/README.md), [AI log](https://github.com/sebiandrei12/CinemaTicket/blob/80d13d7/ai-log/etapa-08.md), [Implementation commit](https://github.com/sebiandrei12/CinemaTicket/commit/80d13d7) | Review documentation and run npm run build and npm run lint |

### Stage 8 publication

Implementation commit:

[Stage 8: routing and detail page – 80d13d7](https://github.com/sebiandrei12/CinemaTicket/commit/80d13d7)

The verification checklist is maintained in a separate commit:

`Stage 8: checklist`

AI documentation:

[ai-log/etapa-08.md](ai-log/etapa-08.md)



---

## Stage 9: Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | Express backend starts on port 3001 | [package.json](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/backend/package.json#L6-L10), [server.js](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/backend/src/server.js#L9-L20) | Run `npm ci` and `npm start` in `backend/`; check `/health` returns 200 |
| S9-R2 | All five REST routes return correct HTTP codes | [routes/bilete.js](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/backend/src/routes/bilete.js#L17-L62) | Test GET, POST, PATCH and DELETE; expect 200, 201, 200, 204 and 404 after deletion |
| S9-R3 | Invalid data returns HTTP 400 and a clear error | [validation.js](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/backend/src/validation.js#L13-L80) | POST `{}` and `{"titlu":""}`; expect HTTP 400 with JSON `error` |
| S9-R4 | React works with Express, without json-server | [frontend/package.json](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/frontend/package.json#L6-L28), [api.js](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/frontend/src/api.js#L3-L18) | Start Express and React; test CRUD and refresh; verify json-server and db.json are removed |
| S9-R5 | CORS is correctly configured | [app.js](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/backend/src/app.js#L8-L19) | Open localhost:5173, check console and Access-Control-Allow-Origin header |
| S9-R6 | README Stage 9 section and AI log exist | [README.md](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/README.md), [etapa-09.md](https://github.com/sebiandrei12/CinemaTicket/blob/e1e65f1fea11e9b1a087c28ef49423e667ed3c31/ai-log/etapa-09.md) | Read the documentation and AI log |
| S9-R7 | Stage 9 implementation commit published | [Stage 9 implementation](https://github.com/sebiandrei12/CinemaTicket/commit/e1e65f1fea11e9b1a087c28ef49423e667ed3c31) | Verify the commit on GitHub |
