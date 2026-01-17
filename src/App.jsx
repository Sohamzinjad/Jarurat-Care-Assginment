import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import PatientForm from './pages/PatientForm';
import VolunteerForm from './pages/VolunteerForm';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-request" element={<PatientForm />} />
            <Route path="/volunteer-register" element={<VolunteerForm />} />
          </Routes>
        </main>

        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          background: 'rgba(255,255,255,0.5)'
        }}>
          <p style={{ marginBottom: '0.5rem' }}>&copy; {new Date().getFullYear()} MediHelp NGO. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem', opacity: 0.8, fontStyle: 'italic' }}>
            AI-generated insights are for assistance only and not a medical diagnosis.
          </p>
        </footer>

        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
