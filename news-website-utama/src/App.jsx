import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import News from './pages/News';
import About from './pages/About';
import Business from './pages/Business';
import Sports from './pages/Sports';
import Technology from './pages/Technology';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import { useAuth } from './hooks/useAuth';
function App() {
  const { user } = useAuth();
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<Business />} />
        <Route path="/sports" element={<Sports />} />
        {/* <Route path="/technology" element={<Technology />} /> */}

        {/* Login route */}
        <Route path="/login" element={<LoginForm />} />

        {/* Protected dashboard route */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard currentUser={user} onLogout={() => setCurrentUser(null)} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;