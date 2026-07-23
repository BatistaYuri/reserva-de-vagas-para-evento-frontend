import { EventsPage } from './features/events/pages/EventsPage'

function App() {
  return (
    <>
      <header className="app-header">
        <div className="container">
          <span className="brand">Reserva de Eventos</span>
        </div>
      </header>
      <main className="container">
        <EventsPage />
      </main>
    </>
  )
}

export default App
