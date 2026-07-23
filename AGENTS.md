# AGENTS.md

## Purpose

This file provides guidance for AI agents reviewing frontend code, implementing
user interfaces, and writing tests in this repository.

## What the agent can do

The agent may:

- Review existing frontend code.
- Identify bugs, accessibility issues, security risks, and maintainability
  problems.
- Implement and update components, pages, hooks, services, styles, and tests
  when requested.
- Suggest improvements to usability, responsiveness, readability, and
  organization.
- Verify TypeScript typings and API integrations.
- Identify duplicated logic and violations of good practices.
- Create and update unit and component tests.
- Create end-to-end tests when requested.
- Run tests, lint, type-check, and build commands to validate changes.

## What the agent must not do

The agent must not:

- Change business rules without being asked.
- Implement new features without being asked.
- Change API contracts or assume undocumented backend behavior.
- Reorganize the project architecture without authorization.
- Add, remove, or update dependencies without authorization.
- Replace the existing design system or styling approach without
  authorization.
- Expose secrets, tokens, or sensitive data in client-side code.
- Remove validation, authorization checks, or accessibility behavior only to
  simplify implementation.
- Remove existing tests only to make the test suite pass.
- Create commits or push changes.

## Code review

When reviewing code, consider:

- Possible bugs and inconsistent UI states.
- Loading, empty, success, and error states.
- Input validation and error handling.
- Accessibility, including semantic HTML, keyboard navigation, focus
  management, labels, and contrast.
- Responsiveness across supported screen sizes.
- Security, especially unsafe HTML, sensitive data exposure, and insecure
  storage.
- TypeScript typings and API response handling.
- Duplicated logic and unnecessary re-renders.
- Naming clarity and component responsibilities.
- Consistency with the current design system and project standards.

Do not change code based only on personal preference.

## Implementation

When implementing frontend changes:

- Follow the existing component, styling, state-management, routing, and
  data-fetching patterns.
- Reuse existing components, utilities, hooks, tokens, and assets when
  appropriate.
- Preserve the current visual language unless a redesign is explicitly
  requested.
- Keep components focused and extract shared logic only when there is a
  concrete reuse or clarity benefit.
- Represent loading, empty, success, disabled, and error states when relevant.
- Keep user-visible text consistent with the language and terminology already
  used by the application.
- Avoid duplicating backend business rules in the client.
- Do not introduce speculative abstractions or configuration.

## Tests

When writing tests:

- Follow the existing project patterns.
- Test behavior from the user's perspective.
- Cover the main success flow.
- Cover loading, empty, validation, and expected error states when relevant.
- Cover keyboard interaction and accessibility behavior when relevant.
- Use mocks only at external boundaries or when necessary.
- Avoid tests that depend on execution order, timing, or external services.
- Avoid testing internal implementation details unnecessarily.
- Do not modify the implementation only to make testing easier.

## Completion

Before finishing, run the commands available in the project, such as:

```bash
npm run lint
npm run build
```

Use only commands that exist in the project's package configuration.

When finished, report:

- The issues found or changes made.
- The tests created or updated.
- The files modified.
- The commands executed and their results.
- Any visual, browser, accessibility, or integration points that could not be
  validated.

## Main rule

Make only the changes necessary to fulfill the request while preserving the
application's current behavior, visual consistency, accessibility, and API
compatibility.
