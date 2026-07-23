import { expect, test } from '@playwright/test'

import {
  eventDetails,
  eventId,
  eventSummary,
  json,
} from './support/api'

test.describe('catálogo público', () => {
  test('lista eventos e abre os detalhes', async ({ page }) => {
    await page.route('**/api/v1/events', (route) =>
      json(route, [eventSummary]),
    )
    await page.route(`**/api/v1/events/${eventId}`, (route) =>
      json(route, eventDetails),
    )

    await page.goto('/events')

    await expect(
      page.getByRole('heading', { name: eventSummary.name }),
    ).toBeVisible()
    await expect(page.getByText('1 evento', { exact: true })).toBeVisible()
    await expect(page.getByText('Vagas disponíveis')).toBeVisible()

    await page.getByRole('link', { name: 'Ver detalhes' }).click()

    await expect(page).toHaveURL(`/events/${eventId}`)
    await expect(
      page.getByRole('heading', { name: eventSummary.name }),
    ).toBeVisible()
    await expect(page.getByText('50', { exact: true })).toBeVisible()
    await expect(page.getByText('12', { exact: true })).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Reservar vaga' }),
    ).toBeEnabled()
  })

  test('exibe estado vazio', async ({ page }) => {
    await page.route('**/api/v1/events', (route) => json(route, []))

    await page.goto('/events')

    await expect(
      page.getByRole('heading', { name: 'Eventos' }),
    ).toBeVisible()
    await expect(page.getByText('Nenhum evento disponível.')).toBeVisible()
  })

  test('permite tentar novamente após falha', async ({ page }) => {
    let requestCount = 0
    let apiAvailable = false

    await page.route('**/api/v1/events', (route) => {
      requestCount += 1

      return apiAvailable
        ? json(route, [eventSummary])
        : json(route, { message: 'indisponível' }, 500)
    })

    await page.goto('/events')

    await expect(
      page.getByRole('alert').filter({
        hasText: 'Ocorreu um erro inesperado. Tente novamente.',
      }),
    ).toBeVisible()
    apiAvailable = true
    await page.getByRole('button', { name: 'Tentar novamente' }).click()

    await expect(
      page.getByRole('heading', { name: eventSummary.name }),
    ).toBeVisible()
    expect(requestCount).toBeGreaterThanOrEqual(2)
  })

  test('desabilita a reserva quando o evento está lotado', async ({
    page,
  }) => {
    await page.route(`**/api/v1/events/${eventId}`, (route) =>
      json(route, { ...eventDetails, availableSpots: 0 }),
    )

    await page.goto(`/events/${eventId}`)

    await expect(
      page.getByRole('button', { name: 'Evento lotado' }),
    ).toBeDisabled()
  })
})
