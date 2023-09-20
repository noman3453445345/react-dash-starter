import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>ReactDash</h2>
      </div>
      <nav className="sidebar-nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          end
        >
          <span className="nav-icon">&#9632;</span>
          Dashboard
        </NavLink>
        <NavLink
          to="/analytics"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <span className="nav-icon">&#9650;</span>
          Analytics
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <span className="nav-icon">&#9679;</span>
          Users
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <span className="nav-icon">&#9881;</span>
          Settings
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <p>v0.1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
