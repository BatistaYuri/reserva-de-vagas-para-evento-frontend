import { formatDateTime } from '../../../utils/date-formatters'
import type { Reservation } from '../types/reservation'

type ReservationDetailsProps = {
  reservation: Reservation
}

export function ReservationDetails({
  reservation,
}: ReservationDetailsProps) {
  return (
    <div className="reservation-details">
      <div>
        <span className="reservation-details__label">Evento</span>
        <span className="reservation-details__value">
          {reservation.eventName}
        </span>
      </div>
      <div>
        <span className="reservation-details__label">Data do evento</span>
        <span className="reservation-details__value">
          {formatDateTime(reservation.startsAt)}
        </span>
      </div>
      <div>
        <span className="reservation-details__label">Local</span>
        <span className="reservation-details__value">
          {reservation.location}
        </span>
      </div>
      <div>
        <span className="reservation-details__label">Identificador</span>
        <span className="reservation-details__value">{reservation.id}</span>
      </div>
      <div>
        <span className="reservation-details__label">Status</span>
        <span className="reservation-details__value">{reservation.status}</span>
      </div>
      <div>
        <span className="reservation-details__label">Data da reserva</span>
        <span className="reservation-details__value">
          {formatDateTime(reservation.createdAt)}
        </span>
      </div>
    </div>
  )
}
