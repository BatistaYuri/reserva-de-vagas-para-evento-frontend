import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { useAuth } from '../../auth/context/useAuth'
import { createReservation } from '../api/reservations-api'

type ReserveEventButtonProps = {
  eventId: string
  isSoldOut: boolean
  onConflict: () => void
}

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status === 409) {
    return 'A vaga não pôde ser reservada: o evento está lotado ou você já possui uma reserva.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível reservar a vaga.'
}

export function ReserveEventButton({ eventId, isSoldOut, onConflict }: ReserveEventButtonProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, token } = useAuth()
  const requestInProgress = useRef(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleReservation() {
    if (requestInProgress.current) {
      return
    }

    if (!isAuthenticated || !token) {
      const returnTo = `${location.pathname}${location.search}${location.hash}`
      navigate('/login', { state: { returnTo } })
      return
    }

    requestInProgress.current = true
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const reservation = await createReservation(eventId, token)
      navigate(`/reservations/${encodeURIComponent(reservation.id)}`)
    } catch (error) {
      setErrorMessage(getErrorMessage(error))

      if (error instanceof ApiError && error.status === 409) {
        onConflict()
      }
    } finally {
      requestInProgress.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <div className="reservation-action">
      <button
        className="button"
        type="button"
        disabled={isSubmitting || isSoldOut}
        onClick={handleReservation}
      >
        {isSubmitting ? 'Reservando...' : isSoldOut ? 'Evento lotado' : 'Reservar vaga'}
      </button>
      {errorMessage && (
        <p className="form-message form-message--error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  )
}
