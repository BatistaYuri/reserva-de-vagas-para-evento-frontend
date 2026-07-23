# Implemented Business Rules

The frontend reflects these rules, while the backend remains authoritative for
authentication, capacity, duplicates, ownership and concurrency.

## Authentication

- Registration trims name and e-mail, but not password. Name is required and
  limited to 150 characters; e-mail must be valid and limited to 320;
  password must contain 8 to 64 characters.
- Registration does not log the user in. Success redirects to login with a
  message and e-mail prefill; `409` reports an already registered e-mail.
- Login trims e-mail, but not password. It requires a valid e-mail of at most
  320 characters and a non-empty password of at most 64.
- Invalid credentials use one ambiguous message. A valid response must contain
  `accessToken`, stored as `event-reservation.access-token`.
- Authentication is inferred from token presence; JWT claims are not decoded.
- Reservation pages require authentication. Authenticated `401` responses and
  **Sair** clear the local token; there is no remote logout.
- Safe return paths must start with one `/` and cannot target login or
  registration. After login, a user returning to an event must request the
  reservation again.

## Events

- Event list and detail are public, and catalog order follows the API.
- Cards show name, localized date/time, location and the API's `available`
  value. They do not infer capacity.
- Details show capacity and remaining spots; availability is
  `availableSpots > 0`.
- With zero spots, the reservation action is disabled and says
  **Evento lotado**.
- Catalog and details expose loading, failure and retry states; the catalog
  also has an empty state. Invalid (`400`) and missing (`404`) event IDs have
  distinct messages.
- Dates use `pt-BR` and the browser time zone; invalid values are shown
  unchanged.

## Reservations

- Only authenticated users can reserve. Creation sends the event ID in the URL,
  no body, and accepts exactly `201` as success.
- Disabled state plus an immediate request guard prevent duplicate submissions.
- The backend decides final availability and duplicates, even when cached UI
  data indicates availability.
- Success navigates to `/reservations/:reservationId`.
- A `409` ambiguously reports a full event or existing reservation, then
  refreshes event details.
- Users can list and open only their own reservations, as enforced by the
  backend. Missing or inaccessible details return `404`.
- Reservation views expose event data, reservation ID, creation date and the
  only currently modeled status: `CONFIRMED`.
- There are no cancellation, editing, transfer or administration actions.

## Feedback and security

- Forms and reservation creation disable repeated actions and show progress.
- Cancelled reads do not create user errors or stale updates. Network and
  server failures receive distinct Portuguese messages.
- Errors use alert semantics and loading/success feedback uses status semantics
  where rendered.
- React escapes API values; the app does not use unsafe HTML. Passwords and
  profile data are not persisted, and credentials or tokens must not be logged.
- The frontend has no refresh-token flow, proactive expiration timer or
  dependency on structured API error codes.
