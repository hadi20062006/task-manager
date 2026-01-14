import React from "react";

const STATUSES = ["", "Pending", "In Progress", "Approved", "Done"];
const PRIORITIES = ["", "Low", "Medium", "High"];

export default function FilterBar({ filters, onChange }) {
  return (
    <div className="card">
      <div className="card-inner">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row" style={{ flex: 1, minWidth: 260 }}>
            <input
              className="input"
              placeholder="Search title / description…"
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
            />
          </div>

          <div className="row">
            <select
              className="select"
              value={filters.status}
              onChange={(e) => onChange({ ...filters, status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s ? `Status: ${s}` : "All statuses"}</option>
              ))}
            </select>

            <select
              className="select"
              value={filters.priority}
              onChange={(e) => onChange({ ...filters, priority: e.target.value })}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p ? `Priority: ${p}` : "All priorities"}</option>
              ))}
            </select>

            <button className="btn" onClick={() => onChange({ status: "", priority: "", search: "" })}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
