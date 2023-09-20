import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';

function Placeholder({ title }) {
  return (
    <div className="page-content">
      <h1>{title}</h1>
      <p>This page is under construction.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Placeholder title="Dashboard" />} />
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
