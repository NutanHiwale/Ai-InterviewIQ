import React from "react";
import { navItems } from "../utils/navItems";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  const icons = {
    Dashboard: (
      <svg viewBox="0 0 24 24" className="sidebar-icon">
        <path d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6v-9h-6v9Zm0-16v5h6V4h-6Z" />
      </svg>
    ),

    "New Interview": (
      <svg viewBox="0 0 24 24" className="sidebar-icon">
        <path d="M6 3h8l4 4v14H6V3Z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
        <path d="M18.5 12.5v3" />
        <path d="M17 14h3" />
      </svg>
    ),

    History: (
      <svg viewBox="0 0 24 24" className="sidebar-icon">
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v6h6M12 7v5l3 2" />
      </svg>
    ),

    Profile: (
      <svg viewBox="0 0 24 24" className="sidebar-icon">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  };

  return (
    <aside className="sidebar">
      <div>
        <header className="sidebar-header">
          <div className="sidebar-logo">AI</div>

          <div>
            <h1>Ai-InterviewIQ</h1>
            <p>AI Interview Platform</p>
          </div>
        </header>

        <nav className="sidebar-nav">
          <br />

          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""
                    }`
                  }
                >
                  {icons[item.name]}
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button onClick={logout} className="logout-btn">
          <svg viewBox="0 0 24 24" className="sidebar-icon">
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
            <path d="M21 4v16" />
          </svg>

          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;