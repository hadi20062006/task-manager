import React from "react";
import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.12)",
  background: isActive ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)",
  marginBottom: 10
});

export default function Sidebar() {
  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <div className="h1">Menu</div>
        <div className="muted" style={{ fontSize: 13 }}>
          Move quickly between sections.
        </div>
      </div>

      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/create" style={linkStyle}>
        New Request
      </NavLink>

      <div className="hr" />

      <div className="muted" style={{ fontSize: 12, lineHeight: 1.5 }}>
        Built for our teams to manage requests with clarity, ownership, and faster turnaround.
      </div>
    </div>
  );
}

