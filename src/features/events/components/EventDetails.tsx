import { Card } from '../../../components/Card'
import type { EventDetails as EventDetailsType } from '../types/event'
import { formatDateTime } from '../../../utils/date-formatters'

type EventDetailsProps = {
  event: EventDetailsType
}

export function EventDetails({ event }: EventDetailsProps) {
  const hasAvailableSpots = event.availableSpots > 0

  return (
    <Card className="event-details">
      <h1>{event.name}</h1>
      <div className="event-card__details">
        <div>
          <span className="event-card__label">Data</span>
          <span>{formatDateTime(event.startsAt)}</span>
        </div>
        <div>
          <span className="event-card__label">Local</span>
          <span>{event.location}</span>
        </div>
        <div>
          <span className="event-card__label">Capacidade</span>
          <span>{event.capacity}</span>
        </div>
        <div>
          <span className="event-card__label">Vagas disponíveis</span>
          <span>{event.availableSpots}</span>
        </div>
        <div>
          <span className="event-card__label">Disponibilidade</span>
          <div>
            <span
              className={`availability ${hasAvailableSpots ? 'availability--open' : 'availability--closed'}`}
            >
              {hasAvailableSpots ? 'Vagas disponíveis' : 'Evento lotado'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}
