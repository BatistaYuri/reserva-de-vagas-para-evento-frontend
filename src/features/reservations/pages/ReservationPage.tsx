import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { useAuth } from '../../auth/context/useAuth'
import { getReservation } from '../api/reservations-api'
import { ReservationConfirmation } from '../components/ReservationConfirmation'
import type { Reservation } from '../types/reservation'

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status === 404) {
    return 'Reserva não encontrada.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível carregar a reserva.'
}

export function ReservationPage() {
  const { reservationId } = useParams()
  const { token } = useAuth()
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    if (!reservationId || !token) {
      setErrorMessage('Não foi possível carregar a reserva.')
      setIsLoading(false)
      return
    }

    const currentReservationId = reservationId
    const currentToken = token
    const controller = new AbortController()

    async function loadReservation() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const loadedReservation = await getReservation(
          currentReservationId,
          currentToken,
          controller.signal,
        )
        setReservation(loadedReservation)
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

    void loadReservation()

    return () => controller.abort()
  }, [reservationId, requestVersion, token])

  if (isLoading) {
    return <p className="feedback" role="status">Carregando reserva...</p>
  }

  if (errorMessage) {
    return (
      <section className="feedback-panel">
        <p role="alert">{errorMessage}</p>
        <div className="actions">
          <button
            className="button"
            type="button"
            onClick={() => setRequestVersion((value) => value + 1)}
          >
            Tentar novamente
          </button>
          <Link to="/reservations">Voltar para minhas reservas</Link>
        </div>
      </section>
    )
  }

  if (!reservation) {
    return null
  }

  return (
    <section>
      <Link className="back-link" to="/reservations">
        Voltar para minhas reservas
      </Link>
      <ReservationConfirmation reservation={reservation} />
    </section>
  )
}
