import { Link, Navigate, Route, Routes } from 'react-router-dom'

import { RegisterPage } from './features/auth/pages/RegisterPage'
import { EventDetailsPage } from './features/events/pages/EventDetailsPage'
import { EventsPage } from './features/events/pages/EventsPage'

function App() {
  return (
    <>
      <header className="app-header">
        <div className="container">
          <Link className="brand" to="/events">Reserva de Eventos</Link>
          <nav className="app-nav" aria-label="Navegação principal">
            <Link to="/events">Eventos</Link>
            <Link to="/register">Criar conta</Link>
          </nav>
        </div>
      </header>
      <main className="container app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailsPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
