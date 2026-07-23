import type { Page, Route } from '@playwright/test'

export const accessToken = 'token-e2e'
export const eventId = '11111111-1111-4111-8111-111111111111'
export const reservationId = '22222222-2222-4222-8222-222222222222'

export const eventSummary = {
  id: eventId,
  name: 'Workshop de Rastreabilidade',
  startsAt: '2026-08-15T15:00:00Z',
  location: 'Centro de Eventos',
  available: true,
}

export const eventDetails = {
  id: eventId,
  name: eventSummary.name,
  startsAt: eventSummary.startsAt,
  location: eventSummary.location,
  capacity: 50,
  availableSpots: 12,
}

export const reservation = {
  id: reservationId,
  eventId,
  eventName: eventSummary.name,
  startsAt: eventSummary.startsAt,
  location: eventSummary.location,
  status: 'CONFIRMED',
  createdAt: '2026-07-23T15:00:00Z',
}

export async function json(
  route: Route,
  body: unknown,
  status = 200,
): Promise<void> {
  await route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify(body),
  })
}

export async function authenticate(page: Page): Promise<void> {
  await page.addInitScript(
    ({ key, token }) => window.localStorage.setItem(key, token),
    {
      key: 'event-reservation.access-token',
      token: accessToken,
    },
  )
}
