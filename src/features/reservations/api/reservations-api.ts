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
