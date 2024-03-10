import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';

function Placeholder({ title }) {
  return (
    <div className="page-content">
      <h1>{title}</h1>
      <p>This page is under construction.</p>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleCloseMobile = () => {
    setMobileOpen(false);
  };

  return (
    <Router>
      <div className="app">
        <Sidebar
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          mobileOpen={mobileOpen}
          onCloseMobile={handleCloseMobile}
        />
        <main className="main-content">
          <div className="mobile-header">
            <button
              className="hamburger-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              &#9776;
            </button>
            <span className="mobile-title">ReactDash</span>
          </div>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Placeholder title="Analytics" />} />
            <Route path="/users" element={<Placeholder title="Users" />} />
            <Route path="/settings" element={<Placeholder title="Settings" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
