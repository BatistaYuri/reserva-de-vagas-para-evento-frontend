import { useEffect, useState } from 'react'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { useAuth } from '../../auth/context/useAuth'
import { getReservations } from '../api/reservations-api'
import { ReservationList } from '../components/ReservationList'
import type { Reservation } from '../types/reservation'

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível carregar as reservas.'
}

export function ReservationsPage() {
  const { token } = useAuth()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    if (!token) {
      setErrorMessage('Não foi possível carregar as reservas.')
      setIsLoading(false)
      return
    }

    const currentToken = token
    const controller = new AbortController()

    async function loadReservations() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const loadedReservations = await getReservations(
          currentToken,
          controller.signal,
        )
        setReservations(loadedReservations)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        if (error instanceof ApiError && error.status === 401) {
          return
        }

        setErrorMessage(getErrorMessage(error))
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadReservations()

    return () => controller.abort()
  }, [requestVersion, token])

  if (isLoading) {
    return <p className="feedback" role="status">Carregando reservas...</p>
  }

  if (errorMessage) {
    return (
      <section className="feedback-panel">
        <p role="alert">{errorMessage}</p>
        <button
          className="button"
          type="button"
          onClick={() => setRequestVersion((value) => value + 1)}
        >
          Tentar novamente
        </button>
      </section>
    )
  }

  if (reservations.length === 0) {
    return (
      <section className="feedback-panel">
        <h1>Minhas reservas</h1>
        <p>Nenhuma reserva encontrada.</p>
      </section>
    )
  }

  return <ReservationList reservations={reservations} />
}
