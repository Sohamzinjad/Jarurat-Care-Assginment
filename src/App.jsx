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
      <div className="app-wrapper">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-request" element={<PatientForm />} />
            <Route path="/volunteer-register" element={<VolunteerForm />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <p className="footer-copy">&copy; {new Date().getFullYear()} MediHelp NGO. All rights reserved.</p>
          <p className="footer-disclaimer">
            AI-generated insights are for assistance only and not a medical diagnosis.
          </p>
        </footer>

        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
