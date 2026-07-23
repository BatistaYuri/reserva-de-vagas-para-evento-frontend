# Frontend Architecture

## Stack and composition

The application uses React 19, React DOM, TypeScript 6, React Router 7 and Vite
8. Oxlint provides linting. It uses native `fetch`, forms and React state, with
no component, HTTP, validation, form, test or external state library.

`src/main.tsx` imports the global CSS and mounts:

```text
StrictMode
└── BrowserRouter
    └── AuthProvider
        └── App
```

`src/App.tsx` owns the shared header and routes:

| Route | Access | Screen |
|---|---|---|
| `/` | public | redirects to `/events` |
| `/events` | public | event catalog |
| `/events/:eventId` | public | event details and reservation action |
| `/login` | public | login |
| `/register` | public | registration |
| `/reservations` | protected | user's reservations |
| `/reservations/:reservationId` | protected | reservation details |

There is no wildcard route. `ProtectedRoute` redirects anonymous users to login
and preserves a safe path, query and hash for returning after authentication.

## Source structure

- `src/features/auth`: API, forms, pages, token storage, navigation safety,
  context and types.
- `src/features/events`: public catalog/detail API, UI, pages and types.
- `src/features/reservations`: protected API, pages, action, display and types.
- `src/components`: shared form primitives.
- `src/lib`: shared fetch-based API client.
- `src/routes`: authentication route guard.
- `src/styles`: global visual system.
- `src/utils`: shared date formatting.

Pages coordinate requests and state; components render UI and own local
interaction state. Authentication is the only global state. `App` composes the
reservation action into event details so feature internals remain independent.

## API and authentication

Feature APIs call `apiRequest`, which normalizes paths below `/api/v1`, adds
JSON and bearer headers only when needed, supports abort signals, parses JSON
successes and classifies HTTP and network errors. An authenticated `401`
invokes the configured unauthorized handler.

`AuthProvider` initializes from
`localStorage["event-reservation.access-token"]`. Login stores only the access
token; logout and authenticated `401` responses remove it. The frontend does
not decode the JWT or model roles.

Page data, errors, retry counters and mutation flags remain local. Read effects
use `AbortController`; retries increment a request version. Reservation
creation also uses an immediate ref guard against duplicate requests.

## UI conventions

Forms use native inputs, `FormData`, local validation and `noValidate`.
Submitting controls are disabled and display progress. Pages preserve distinct
loading, error, retry and empty states where applicable.

`src/styles/global.css` defines the complete visual language and responsive
behavior. Dates use `Intl.DateTimeFormat` with `pt-BR` in the browser time
zone. UI uses semantic elements, associated labels, visible focus and textual
status in addition to color.

## Validation

End-to-end tests use Playwright with Chromium. The browser exercises the
application through the Vite development server, while each test intercepts
the `/api/v1` calls and supplies deterministic backend responses. The suites
cover the public catalog, authentication, protected-route return, reservation
creation, conflict refresh, reservation views and session expiration.

Available checks are:

```bash
npm run lint
npm run build
npm run test:e2e
```

Install Chromium once in a new environment with
`npx playwright install chromium`.

The build runs `tsc -b` before Vite. Playwright traces the first retry and
keeps screenshots for failed tests; generated artifacts are ignored by Git.
