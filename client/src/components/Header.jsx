import React from "react";

export default function Header() {
  return (
    <div className="row" style={{ justifyContent: "space-between" }}>
      <div>
        <div className="h1">Our Company Workspace</div>
        <div className="muted" style={{ fontSize: 13 }}>
          One place to submit requests, track progress, and keep teams aligned—without the back-and-forth.
        </div>
      </div>

      <div className="row">
        <span className="kbd">Internal</span>
        <span className="kbd">Secure</span>
      </div>
    </div>
  );
}
