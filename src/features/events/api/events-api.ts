import { apiRequest } from '../../../lib/api-client'
import type { EventDetails, EventListItem } from '../types/event'

export async function getEvents(signal?: AbortSignal): Promise<EventListItem[]> {
  const response = await apiRequest<unknown>('/events', { signal })

  if (!Array.isArray(response)) {
    throw new Error('A API retornou uma lista de eventos inválida.')
  }

  return response as EventListItem[]
}

export function getEvent(eventId: string, signal?: AbortSignal): Promise<EventDetails> {
  return apiRequest<EventDetails>(`/events/${encodeURIComponent(eventId)}`, {signal})
}
