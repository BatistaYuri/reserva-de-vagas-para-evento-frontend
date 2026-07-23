import { formatDateTime } from '../../../utils/date-formatters'
import type { Reservation } from '../types/reservation'

type ReservationConfirmationProps = {
  reservation: Reservation
}

export function ReservationConfirmation({
  reservation,
}: ReservationConfirmationProps) {
  return (
    <article className="reservation-confirmation">
      <h1>Reserva confirmada</h1>
      <div className="reservation-confirmation__details">
        <div>
          <span className="reservation-confirmation__label">Identificador</span>
          <span className="reservation-confirmation__value">{reservation.id}</span>
        </div>
        <div>
          <span className="reservation-confirmation__label">Status</span>
          <span className="reservation-confirmation__value">{reservation.status}</span>
        </div>
        <div>
          <span className="reservation-confirmation__label">Data da reserva</span>
          <span className="reservation-confirmation__value">
            {formatDateTime(reservation.createdAt)}
          </span>
        </div>
      </div>
    </article>
  )
}
