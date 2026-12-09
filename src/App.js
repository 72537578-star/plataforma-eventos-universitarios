import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import NavbarMenu from './components/NavbarMenu';
import Footer from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import EventsPage from './pages/EventsPage';
import ParticipantsPage from './pages/ParticipantsPage';
import EnrollmentsPage from './pages/EnrollmentsPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <NavbarMenu />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/eventos" element={<EventsPage />} />
              <Route path="/participantes" element={<ParticipantsPage />} />
              <Route path="/inscripciones" element={<EnrollmentsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
