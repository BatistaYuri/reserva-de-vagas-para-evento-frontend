import { Link, Navigate, NavLink, Route, Routes } from 'react-router-dom'

import { useAuth } from './features/auth/context/useAuth'
import { LoginPage } from './features/auth/pages/LoginPage'
import { RegisterPage } from './features/auth/pages/RegisterPage'
import { EventDetailsPage } from './features/events/pages/EventDetailsPage'
import { EventsPage } from './features/events/pages/EventsPage'
import { ReserveEventButton } from './features/reservations/components/ReserveEventButton'
import { ReservationPage } from './features/reservations/pages/ReservationPage'
import { ReservationsPage } from './features/reservations/pages/ReservationsPage'
import { ProtectedRoute } from './routes/ProtectedRoute'

function App() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <>
      <header className="app-header">
        <div className="container">
          <Link className="brand" to="/events" aria-label="PariPassu Eventos">
            <span className="brand__copy">
              <strong>PariPassu</strong>
              <small>eventos</small>
            </span>
          </Link>
          <nav className="app-nav" aria-label="Navegação principal">
            <NavLink to="/events">Eventos</NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/reservations">Minhas reservas</NavLink>
                <button className="nav-button" type="button" onClick={logout}>
                  Sair
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Entrar</NavLink>
                <Link className="nav-cta" to="/register">Criar conta</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="container app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<EventsPage />} />
          <Route
            path="/events/:eventId"
            element={(
              <EventDetailsPage
                renderActions={(event, refreshEvent) => (
                  <ReserveEventButton
                    eventId={event.id}
                    isSoldOut={event.availableSpots === 0}
                    onConflict={refreshEvent}
                  />
                )}
              />
            )}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route
              path="/reservations/:reservationId"
              element={<ReservationPage />}
            />
          </Route>
        </Routes>
      </main>
    </>
  )
}

export default App
