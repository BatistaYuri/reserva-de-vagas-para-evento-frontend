import { Link, Navigate, Route, Routes } from 'react-router-dom'

import { EventDetailsPage } from './features/events/pages/EventDetailsPage'
import { EventsPage } from './features/events/pages/EventsPage'

function App() {
  return (
    <>
      <header className="app-header">
        <div className="container">
          <Link className="brand" to="/events">Reserva de Eventos</Link>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailsPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
