import type { EventListItem } from '../types/event'
import { EventCard } from './EventCard'

type EventListProps = {
  events: EventListItem[]
}

export function EventList({ events }: EventListProps) {
  return (
    <section aria-labelledby="events-heading">
      <h1 id="events-heading">Eventos</h1>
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
