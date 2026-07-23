import type { EventListItem } from '../types/event'
import { EventCard } from './EventCard'

type EventListProps = {
  events: EventListItem[]
}

export function EventList({ events }: EventListProps) {
  return (
    <section aria-labelledby="events-heading">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Agenda</span>
          <h2>Escolha onde participar</h2>
        </div>
        <span className="event-count">
          {events.length} {events.length === 1 ? 'evento' : 'eventos'}
        </span>
      </div>
      <ul className="event-grid">
        {events.map((event) => (
          <li className="event-grid__item" key={event.id}>
            <EventCard event={event} />
          </li>
        ))}
      </ul>
    </section>
  )
}
