# Backend API Endpoints

## Conventions

- Base path: `/api/v1`.
- The browser uses relative URLs. Vite proxies `/api` to `VITE_API_URL` or
  `http://localhost:8080`.
- Reservation endpoints require `Authorization: Bearer <accessToken>`.
- JSON bodies use `Content-Type: application/json`.
- IDs are UUIDs and dates are ISO 8601 instants.

## Authentication

### `POST /auth/register`

Public. Body:

```json
{ "name": "Nome", "email": "pessoa@example.com", "password": "senha-segura" }
```

Returns `201` with `{ id, name, email, createdAt }`. Registration does not
authenticate. A normalized e-mail already registered returns `409`.

### `POST /auth/login`

Public. Body:

```json
{ "email": "pessoa@example.com", "password": "senha-segura" }
```

Returns `200` with:

```json
{ "accessToken": "jwt", "tokenType": "Bearer", "expiresIn": 28800 }
```

Invalid credentials return `401`.

## Events

### `GET /events`

Public. Returns `200` with an array in backend order:

```json
[
  {
    "id": "uuid",
    "name": "Evento",
    "startsAt": "2026-08-15T12:00:00Z",
    "location": "Online",
    "available": true
  }
]
```

### `GET /events/:eventId`

Public. Returns `200` with:

```json
{
  "id": "uuid",
  "name": "Evento",
  "startsAt": "2026-08-15T12:00:00Z",
  "location": "Online",
  "capacity": 50,
  "availableSpots": 12
}
```

Invalid UUIDs return `400`; missing events return `404`.

## Reservations

Ownership is derived from the JWT; the client never sends a user ID.

### `POST /events/:eventId/reservations`

Authenticated, with no body. Returns `201` with:

```json
{
  "id": "uuid",
  "eventId": "event-uuid",
  "status": "CONFIRMED",
  "createdAt": "2026-07-23T12:00:00Z"
}
```

`409` means either a full event or an existing reservation; the contract does
not distinguish the cases.

### `GET /reservations`

Authenticated. Returns `200` with an array of:

```json
{
  "id": "uuid",
  "eventId": "event-uuid",
  "eventName": "Evento",
  "startsAt": "2026-08-15T12:00:00Z",
  "location": "Online",
  "status": "CONFIRMED",
  "createdAt": "2026-07-23T12:00:00Z"
}
```

### `GET /reservations/:reservationId`

Authenticated. Returns `200` with the same detailed representation. Missing or
inaccessible reservations return `404`.

## Error handling

The frontend handles `400`, `401`, `404`, `409` and server errors contextually.
An authenticated `401` clears the local session. It does not depend on a
structured error body. The shared client returns no data for `204`, `205` or an
empty success response; transport failures become `NetworkError`, while
`AbortError` remains distinguishable.
