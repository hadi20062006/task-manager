import React from "react";

function styleForStatus(status) {
  const base = {
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    fontSize: 12
  };

  const map = {
    "Pending": { background: "rgba(234,179,8,0.14)", border: "1px solid rgba(234,179,8,0.30)" },
    "In Progress": { background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.30)" },
    "Approved": { background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.30)" },
    "Done": { background: "rgba(34,197,94,0.14)", border: "1px solid rgba(34,197,94,0.30)" }
  };

  return { ...base, ...(map[status] || {}) };
}

export default function StatusBadge({ status }) {
  return <span style={styleForStatus(status)}>{status}</span>;
}
