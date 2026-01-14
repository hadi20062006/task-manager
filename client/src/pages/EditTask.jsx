import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import { getTask, updateTask } from "../services/api.js";

export default function EditTask() {
  const { id } = useParams();
  const nav = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setErr("");
      setLoading(true);
      try {
        const data = await getTask(id);
        if (mounted) setTask(data);
      } catch (e) {
        if (mounted) setErr(e.message || "Failed to load task.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [id]);

  async function handleSave(payload) {
    await updateTask(id, payload);
    nav("/dashboard");
  }

  if (loading) return <div className="card"><div className="card-inner">Loading…</div></div>;
  if (err) return <div className="toast">{err}</div>;
  if (!task) return <div className="card"><div className="card-inner">Task not found.</div></div>;

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <div className="h1">Edit Task</div>
        <div className="muted" style={{ fontSize: 13 }}>Update title/priority/status.</div>
      </div>

      <TaskForm initialValues={task} submitLabel="Save" onSubmit={handleSave} allowStatus={true} />
    </div>
  );
}
