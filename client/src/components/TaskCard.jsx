import React, { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

const STATUSES = ["Pending", "In Progress", "Approved", "Done"];

export default function TaskCard({ task, onChangeStatus, onDelete }) {
  const [status, setStatus] = useState(task.status);
  const [busy, setBusy] = useState(false);

  async function handleStatusChange(e) {
    const next = e.target.value;
    setStatus(next);
    setBusy(true);
    try {
      await onChangeStatus(task.id, next);
    } finally {
      setBusy(false);
    }
  }

  const updated = task.updatedAt ? new Date(task.updatedAt).toLocaleString() : "—";

  return (
    <div className="card">
      <div className="card-inner">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{task.title}</div>
            <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
              {task.description || "No description."}
            </div>
          </div>
          <StatusBadge status={task.status} />
        </div>

        <div className="hr" />

        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row">
            <span className="kbd">Priority: {task.priority}</span>
            <span className="kbd">Assignee: {task.assignee || "Unassigned"}</span>
            <span className="kbd">Updated: {updated}</span>
          </div>

          <div className="row">
            <select className="select" value={status} onChange={handleStatusChange} disabled={busy}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            <Link className="btn" to={`/edit/${task.id}`}>Edit</Link>

            <button className="btn btn-danger" onClick={() => onDelete(task.id)} disabled={busy}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
