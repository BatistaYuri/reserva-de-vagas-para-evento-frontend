import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { ApiError, NetworkError } from '../../../lib/api-client'
import { useAuth } from '../../auth/context/useAuth'
import { createReservation } from '../api/reservations-api'

type ReserveEventButtonProps = {
  eventId: string
}

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível reservar a vaga.'
}

export function ReserveEventButton({ eventId }: ReserveEventButtonProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, token } = useAuth()
  const requestInProgress = useRef(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSuccessful, setIsSuccessful] = useState(false)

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
    setIsSuccessful(false)

    try {
      await createReservation(eventId, token)
      setIsSuccessful(true)
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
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
        disabled={isSubmitting}
        onClick={handleReservation}
      >
        {isSubmitting ? 'Reservando...' : 'Reservar vaga'}
      </button>
      {errorMessage && (
        <p className="form-message form-message--error" role="alert">
          {errorMessage}
        </p>
      )}
      {isSuccessful && (
        <p className="form-message form-message--success" role="status">
          Reserva criada com sucesso.
        </p>
      )}
    </div>
  )
}
