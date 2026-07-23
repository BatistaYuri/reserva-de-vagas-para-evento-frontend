import { Card } from '../../../components/Card'
import type { EventListItem } from '../types/event'
import { formatDateTime } from '../../../utils/date-formatters'

type EventCardProps = {
  event: EventListItem
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Card className="event-card" interactive>
      <span className="event-card__eyebrow">Evento PariPassu</span>
      <h2 className="event-card__title">{event.name}</h2>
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
          <span className="event-card__label">Disponibilidade</span>
          <div>
            <span
              className={`availability ${event.available ? 'availability--open' : 'availability--closed'}`}
            >
              {event.available ? 'Vagas disponíveis' : 'Evento lotado'}
            </span>
          </div>
        </div>
      </div>
      <Link className="event-card__link" to={`/events/${event.id}`}>
        Ver detalhes
      </Link>
    </Card>
  )
}
import { Link } from 'react-router-dom'
