import { Link } from 'react-router-dom'

import type { Reservation } from '../types/reservation'
import { ReservationDetails } from './ReservationDetails'

type ReservationListProps = {
  reservations: Reservation[]
}

export function ReservationList({ reservations }: ReservationListProps) {
  return (
    <section aria-labelledby="reservations-heading">
      <h1 id="reservations-heading">Minhas reservas</h1>
      <div className="reservation-list">
        {reservations.map((reservation) => (
          <article className="reservation-list__item" key={reservation.id}>
            <ReservationDetails reservation={reservation} />
            <Link
              className="reservation-list__link"
              to={`/reservations/${encodeURIComponent(reservation.id)}`}
            >
              Ver detalhes
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
