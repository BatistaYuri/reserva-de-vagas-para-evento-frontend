import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { getEvent } from '../api/events-api'
import { EventDetails } from '../components/EventDetails'
import type { EventDetails as EventDetailsType } from '../types/event'

type EventDetailsPageProps = {
  renderActions?: (event: EventDetailsType, refreshEvent: () => void) => ReactNode
}

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status === 404) {
    return 'Evento não encontrado.'
  }

  if (error instanceof ApiError && error.status === 400) {
    return 'O identificador do evento é inválido.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível carregar o evento.'
}

export function EventDetailsPage({ renderActions }: EventDetailsPageProps) {
  const { eventId } = useParams()
  const loadedEventId = useRef<string | null>(null)
  const [event, setEvent] = useState<EventDetailsType | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [requestVersion, setRequestVersion] = useState(0)

  function refreshEvent() {
    setRequestVersion((value) => value + 1)
  }

  useEffect(() => {
    if (!eventId) {
      setErrorMessage('O identificador do evento não foi informado.')
      setIsLoading(false)
      return
    }

    const currentEventId = eventId
    const controller = new AbortController()

    async function loadEvent() {
      if (loadedEventId.current !== currentEventId) {
        setIsLoading(true)
      }

      setErrorMessage(null)

      try {
        const loadedEvent = await getEvent(currentEventId, controller.signal)
        loadedEventId.current = currentEventId
        setEvent(loadedEvent)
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

    void loadEvent()

    return () => controller.abort()
  }, [eventId, requestVersion])

  if (isLoading) {
    return <p className="feedback" role="status">Carregando evento...</p>
  }

  if (errorMessage) {
    return (
      <section className="feedback-panel">
        <p role="alert">{errorMessage}</p>
        <div className="actions">
          <button className="button" type="button" onClick={refreshEvent}>
            Tentar novamente
          </button>
          <Link to="/events">Voltar para eventos</Link>
        </div>
      </section>
    )
  }

  if (!event) {
    return null
  }

  return (
    <section>
      <Link className="back-link" to="/events">Voltar para eventos</Link>
      <EventDetails event={event} />
      {renderActions?.(event, refreshEvent)}
    </section>
  )
}
