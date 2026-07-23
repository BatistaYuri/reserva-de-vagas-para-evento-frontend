import { expect, test } from '@playwright/test'

import { accessToken, eventDetails, eventId, json } from './support/api'

test.describe('autenticação', () => {
  test('valida o cadastro no cliente sem chamar a API', async ({ page }) => {
    let requests = 0
    await page.route('**/api/v1/auth/register', (route) => {
      requests += 1
      return route.abort()
    })

    await page.goto('/register')
    await page.getByRole('button', { name: 'Criar conta' }).click()

    await expect(page.getByText('Informe seu nome.')).toBeVisible()
    await expect(page.getByText('Informe seu e-mail.')).toBeVisible()
    await expect(page.getByText('Informe uma senha.')).toBeVisible()
    expect(requests).toBe(0)
  })

  test('cadastra, informa o sucesso e preenche o e-mail no login', async ({
    page,
  }) => {
    const input = {
      name: 'Maria da Silva',
      email: 'maria@example.com',
      password: 'senha-segura',
    }

    await page.route('**/api/v1/auth/register', async (route) => {
      expect(route.request().method()).toBe('POST')
      expect(route.request().postDataJSON()).toEqual(input)
      await json(
        route,
        {
          id: '33333333-3333-4333-8333-333333333333',
          name: input.name,
          email: input.email,
          createdAt: '2026-07-23T15:00:00Z',
        },
        201,
      )
    })

    await page.goto('/register')
    await page.getByLabel('Nome').fill(`  ${input.name}  `)
    await page.getByLabel('E-mail').fill(`  ${input.email}  `)
    await page.getByLabel('Senha').fill(input.password)
    await page.getByRole('button', { name: 'Criar conta' }).click()

    await expect(page).toHaveURL('/login')
    await expect(
      page.getByText('Conta criada com sucesso. Agora faça login.'),
    ).toBeVisible()
    await expect(page.getByLabel('E-mail')).toHaveValue(input.email)
  })

  test('retorna à rota protegida após login e permite sair', async ({
    page,
  }) => {
    await page.route('**/api/v1/auth/login', async (route) => {
      expect(route.request().postDataJSON()).toEqual({
        email: 'maria@example.com',
        password: 'senha-segura',
      })
      await json(route, {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: 28_800,
      })
    })
    await page.route('**/api/v1/reservations', (route) => json(route, []))
    await page.route(`**/api/v1/events/${eventId}`, (route) =>
      json(route, eventDetails),
    )

    await page.goto('/reservations?origem=menu#lista')
    await expect(page).toHaveURL('/login')

    await page.getByLabel('E-mail').fill('maria@example.com')
    await page.getByLabel('Senha').fill('senha-segura')
    await page.getByRole('button', { name: 'Entrar' }).click()

    await expect(page).toHaveURL('/reservations?origem=menu#lista')
    await expect(page.getByText('Nenhuma reserva encontrada.')).toBeVisible()
    await expect
      .poll(() =>
        page.evaluate(() =>
          localStorage.getItem('event-reservation.access-token'),
        ),
      )
      .toBe(accessToken)

    await page.getByRole('button', { name: 'Sair' }).click()

    await expect(page.getByRole('link', { name: 'Entrar' })).toBeVisible()
    await expect
      .poll(() =>
        page.evaluate(() =>
          localStorage.getItem('event-reservation.access-token'),
        ),
      )
      .toBeNull()
  })
})
