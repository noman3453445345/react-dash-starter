import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar({ darkMode, onToggleTheme, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onCloseMobile} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2>ReactDash</h2>
          <button className="sidebar-close" onClick={onCloseMobile}>
            &times;
          </button>
        </div>
        <nav className="sidebar-nav">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end
            onClick={onCloseMobile}
          >
            <span className="nav-icon">&#9632;</span>
            Dashboard
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={onCloseMobile}
          >
            <span className="nav-icon">&#9650;</span>
            Analytics
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={onCloseMobile}
          >
            <span className="nav-icon">&#9679;</span>
            Users
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={onCloseMobile}
          >
            <span className="nav-icon">&#9881;</span>
            Settings
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <p>v0.1.0</p>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? '\u2600' : '\u263E'}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
