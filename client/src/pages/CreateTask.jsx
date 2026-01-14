import React from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import { createTask } from "../services/api.js";

export default function CreateTask() {
  const navigate = useNavigate();

  async function handleCreate(payload) {
    await createTask(payload);
    navigate("/dashboard");
  }

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <div className="h1">New Request</div>
        <div className="muted" style={{ fontSize: 13 }}>
          Submit a request and our team will take it from there.
        </div>
      </div>

      <TaskForm
        submitLabel="Create"
        onSubmit={handleCreate}
        allowStatus={false}
      />
    </div>
  );
}
