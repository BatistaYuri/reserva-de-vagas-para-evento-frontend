import { Card } from '../../../components/Card'
import type { Reservation } from '../types/reservation'
import { ReservationDetails } from './ReservationDetails'

type ReservationConfirmationProps = {
  reservation: Reservation
}

export function ReservationConfirmation({
  reservation,
}: ReservationConfirmationProps) {
  return (
    <Card className="reservation-confirmation">
      <h1>Reserva confirmada</h1>
      <ReservationDetails reservation={reservation} />
    </Card>
  )
}
