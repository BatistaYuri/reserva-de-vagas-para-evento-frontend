import { expect, test } from '@playwright/test'

import {
  accessToken,
  authenticate,
  eventDetails,
  eventId,
  json,
  reservation,
  reservationId,
} from './support/api'

test.describe('reservas autenticadas', () => {
  test.beforeEach(async ({ page }) => {
    await authenticate(page)
  })

  test('cria uma reserva e abre a confirmação', async ({ page }) => {
    await page.route(`**/api/v1/events/${eventId}`, (route) =>
      json(route, eventDetails),
    )
    await page.route(
      `**/api/v1/events/${eventId}/reservations`,
      async (route) => {
        expect(route.request().method()).toBe('POST')
        expect(route.request().headers().authorization).toBe(
          `Bearer ${accessToken}`,
        )
        expect(route.request().postData()).toBeNull()
        await json(route, reservation, 201)
      },
    )
    await page.route(`**/api/v1/reservations/${reservationId}`, (route) => {
      expect(route.request().headers().authorization).toBe(
        `Bearer ${accessToken}`,
      )
      return json(route, reservation)
    })

    await page.goto(`/events/${eventId}`)
    await page.getByRole('button', { name: 'Reservar vaga' }).click()

    await expect(page).toHaveURL(`/reservations/${reservationId}`)
    await expect(
      page.getByRole('heading', { name: 'Reserva confirmada' }),
    ).toBeVisible()
    await expect(page.getByText(reservationId)).toBeVisible()
    await expect(page.getByText('CONFIRMED')).toBeVisible()
  })

  test('mostra conflito e atualiza a disponibilidade do evento', async ({
    page,
  }) => {
    let detailRequests = 0
    let conflictReceived = false

    await page.route(`**/api/v1/events/${eventId}`, (route) => {
      detailRequests += 1
      return json(route, {
        ...eventDetails,
        availableSpots: conflictReceived ? 0 : 1,
      })
    })
    await page.route(
      `**/api/v1/events/${eventId}/reservations`,
      (route) => {
        conflictReceived = true
        return json(route, { message: 'conflito' }, 409)
      },
    )

    await page.goto(`/events/${eventId}`)
    await page.getByRole('button', { name: 'Reservar vaga' }).click()

    await expect(
      page.getByRole('alert').filter({
        hasText:
          'A vaga não pôde ser reservada: o evento está lotado ou você já possui uma reserva.',
      }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Evento lotado' }),
    ).toBeDisabled()
    expect(detailRequests).toBeGreaterThanOrEqual(2)
  })

  test('lista reservas e abre seus detalhes', async ({ page }) => {
    await page.route('**/api/v1/reservations', (route) =>
      json(route, [reservation]),
    )
    await page.route(`**/api/v1/reservations/${reservationId}`, (route) =>
      json(route, reservation),
    )

    await page.goto('/reservations')

    await expect(
      page.getByRole('heading', { name: 'Minhas reservas' }),
    ).toBeVisible()
    await expect(page.getByText(reservation.eventName)).toBeVisible()
    await page.getByRole('link', { name: 'Ver detalhes' }).click()

    await expect(page).toHaveURL(`/reservations/${reservationId}`)
    await expect(
      page.getByRole('heading', { name: 'Reserva confirmada' }),
    ).toBeVisible()
    await page
      .getByRole('link', { name: 'Voltar para minhas reservas' })
      .click()

    await expect(page).toHaveURL('/reservations')
    await expect(
      page.getByRole('heading', { name: 'Minhas reservas' }),
    ).toBeVisible()
  })

  test('limpa a sessão e redireciona ao receber 401', async ({ page }) => {
    await page.route(`**/api/v1/events/${eventId}`, (route) =>
      json(route, eventDetails),
    )
    await page.route(
      `**/api/v1/events/${eventId}/reservations`,
      (route) =>
      json(route, { message: 'não autorizado' }, 401),
    )

    await page.goto(`/events/${eventId}`)
    await page.getByRole('button', { name: 'Reservar vaga' }).click()

    await expect(page).toHaveURL('/login')
    await expect(
      page.getByRole('alert').filter({
        hasText: 'Sua sessão expirou. Entre novamente.',
      }),
    ).toBeVisible()
    await expect
      .poll(() =>
        page.evaluate(() =>
          localStorage.getItem('event-reservation.access-token'),
        ),
      )
      .toBeNull()
  })
})
