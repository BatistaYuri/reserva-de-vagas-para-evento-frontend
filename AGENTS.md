# AI Agent Operating Contract

## Project references

Before changing behavior, consult the relevant project document:

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): stack, routes, source
  boundaries, state and API-client design.
- [`docs/API_ENDPOINTS.md`](docs/API_ENDPOINTS.md): consumed endpoints,
  payloads, responses and HTTP statuses.
- [`docs/BUSINESS_RULES.md`](docs/BUSINESS_RULES.md): validation, access,
  event and reservation rules.

Keep these files accurate when a change affects their subject.

## Project

This is a React 19, TypeScript 6, React Router 7 and Vite 8 frontend for a
public event catalog and authenticated reservations. Oxlint provides linting.
There is no test framework, component library, external state store, form
library, validation library or HTTP library.

Preserve the feature-based organization:

- `src/App.tsx`: shared layout and routes;
- `src/features/*/pages`: screen composition and request state;
- `src/features/*/components`: feature UI and local interaction state;
- `src/features/*/api` and `types`: backend calls and consumed data shapes;
- `src/features/auth/context`: the only shared state;
- `src/lib/api-client.ts`: shared fetch client;
- `src/components`, `src/utils`, `src/routes`: shared code;
- `src/styles/global.css`: the complete visual system.

Features must not import another feature's internal components, API modules or
types. Compose cross-feature behavior at the application or route boundary.

## Working rules

Agents must:

- inspect relevant source, configuration and documentation before editing;
- preserve user changes and limit edits to the request;
- keep visible language and domain terminology in Portuguese;
- follow existing routing, local-state, native-form, fetch and global-CSS
  patterns;
- preserve loading, empty, success, disabled, submitting, retry and error
  states relevant to changed behavior;
- keep backend validation, authorization, capacity, ownership and concurrency
  authoritative;
- preserve `AbortController` handling and duplicate-submission protection;
- use semantic HTML, associated labels, keyboard access, visible focus and
  appropriate `alert`/`status` semantics;
- update the referenced project documents when behavior or contracts change.

Agents must not:

- invent or change API contracts or business rules without authorization;
- add, remove or update dependencies without authorization;
- introduce a global store, caching layer, design system or speculative
  abstraction;
- expose or log credentials or tokens, or use unsafe HTML for API content;
- weaken validation, route protection, accessibility or error handling;
- create commits or push changes unless explicitly requested.

## Review priorities

Prioritize functional and stale-state bugs; incorrect API methods, payloads,
statuses and types; unsafe redirects or token handling; races and duplicate
requests; missing asynchronous states; accessibility; responsive behavior; and
unnecessary duplication. Do not request changes based only on preference.

## Validation and completion

After source or configuration changes, run:

```bash
npm run lint
npm run build
```

There are currently no automated tests or test script. Do not add testing
dependencies or invent a test command without authorization. Documentation-only
changes require Markdown and diff review, not lint or build.

On completion, report behavior or issues addressed, files changed, tests
involved, validation results, and any browser, accessibility, responsive or
backend integration checks that could not be performed.
