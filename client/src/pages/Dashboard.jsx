import React, { useEffect, useMemo, useState } from "react";
import FilterBar from "../components/FilterBar.jsx";
import TaskCard from "../components/TaskCard.jsx";
import { deleteTask, getTasks, updateTask } from "../services/api.js";

export default function Dashboard() {
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: ""
  });

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const stableFilters = useMemo(
    () => filters,
    [filters.status, filters.priority, filters.search]
  );

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const data = await getTasks(stableFilters);
      setTasks(data);
    } catch (err) {
      setError("We couldn’t load requests right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, [stableFilters]); // eslint-disable-line

  async function handleStatusChange(id, status) {
    const updated = await updateTask(id, { status });
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? updated : task))
    );
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this request? This action cannot be undone."
    );
    if (!confirmed) return;

    await deleteTask(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div>
      {/* Header */}
      <div
        className="row"
        style={{ justifyContent: "space-between", marginBottom: 16 }}
      >
        <div>
          <div className="h1">Team Requests</div>
          <div className="muted" style={{ fontSize: 13 }}>
            Track what’s in progress, what needs attention, and what’s already
            completed across the company.
          </div>
        </div>

        <button className="btn" onClick={loadTasks} disabled={loading}>
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} onChange={setFilters} />

      {/* Error */}
      {error && (
        <div style={{ marginTop: 12 }} className="toast">
          {error}
        </div>
      )}

      {/* Content */}
      <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
        {loading ? (
          <div className="card">
            <div className="card-inner">Loading requests…</div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="card">
            <div className="card-inner">
              <div style={{ fontWeight: 700 }}>No requests yet</div>
              <div className="muted" style={{ marginTop: 6 }}>
                When a team submits a request, it will appear here.
              </div>
            </div>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onChangeStatus={handleStatusChange}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
