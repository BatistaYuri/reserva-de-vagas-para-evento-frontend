import { apiRequest } from '../../../lib/api-client'
import type { Reservation } from '../types/reservation'

export function createReservation(eventId: string, accessToken: string): Promise<Reservation> {
  return apiRequest<Reservation>(`/events/${encodeURIComponent(eventId)}/reservations`, {
      method: 'POST',
      accessToken,
      expectedStatus: 201,
    },
  )
}

export function getReservation(reservationId: string, accessToken: string, signal?: AbortSignal): Promise<Reservation> {
  return apiRequest<Reservation>(`/reservations/${encodeURIComponent(reservationId)}`, { accessToken, signal })
}

export async function getReservations(accessToken: string, signal?: AbortSignal): Promise<Reservation[]> {
  const response = await apiRequest<unknown>('/reservations', { accessToken, signal })

  if (!Array.isArray(response)) {
    throw new Error('A API retornou uma lista de reservas inválida.')
  }

  return response as Reservation[]
}
