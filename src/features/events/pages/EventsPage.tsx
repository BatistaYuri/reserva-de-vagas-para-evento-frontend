import { useEffect, useState } from 'react'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { getEvents } from '../api/events-api'
import { EventList } from '../components/EventList'
import type { EventListItem } from '../types/event'

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível carregar os eventos.'
}

export function EventsPage() {
  const [events, setEvents] = useState<EventListItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadEvents() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const loadedEvents = await getEvents(controller.signal)
        setEvents(loadedEvents)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setErrorMessage(getErrorMessage(error))
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadEvents()

    return () => controller.abort()
  }, [requestVersion])

  if (isLoading) {
    return <p className="feedback" role="status">Carregando eventos...</p>
  }

  if (errorMessage) {
    return (
      <section className="feedback-panel">
        <p role="alert">{errorMessage}</p>
        <button className="button" type="button" onClick={() => setRequestVersion((value) => value + 1)}>
          Tentar novamente
        </button>
      </section>
    )
  }

  if (events.length === 0) {
    return (
      <section className="feedback-panel">
        <h1>Eventos</h1>
        <p>Nenhum evento disponível.</p>
      </section>
    )
  }

  return <EventList events={events} />
}
