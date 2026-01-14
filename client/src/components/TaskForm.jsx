import React, { useMemo, useState } from "react";

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Approved", "Done"];

export default function TaskForm({ initialValues, onSubmit, submitLabel = "Save", allowStatus = false }) {
  const init = useMemo(() => ({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    priority: initialValues?.priority || "Medium",
    status: initialValues?.status || "Pending",
    assignee: initialValues?.assignee || ""
  }), [initialValues]);

  const [values, setValues] = useState(init);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function update(patch) {
    setValues((v) => ({ ...v, ...patch }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!values.title || values.title.trim().length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }

    setBusy(true);
    try {
      const payload = {
        title: values.title.trim(),
        description: values.description.trim(),
        priority: values.priority,
        assignee: values.assignee.trim()
      };
      if (allowStatus) payload.status = values.status;

      await onSubmit(payload);
    } catch (err) {
      setError(err?.message || "Failed to save.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="card-inner">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="h1">{submitLabel}</div>
<div className="muted" style={{ fontSize: 13 }}>
  Add the details below—our team will review and follow up.
</div>

          </div>
          <button className="btn" type="submit" disabled={busy}>
            {busy ? "Saving…" : submitLabel}
          </button>
        </div>

        {error ? <div style={{ marginTop: 12 }} className="toast">{error}</div> : null}

        <div className="hr" />

        <div className="row">
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Title *</div>
            <input className="input" value={values.title} onChange={(e) => update({ title: e.target.value })} />
          </div>

          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Assignee</div>
            <input className="input" value={values.assignee} onChange={(e) => update({ assignee: e.target.value })} />
          </div>
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Priority</div>
            <select className="select" value={values.priority} onChange={(e) => update({ priority: e.target.value })}>
              {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Status</div>
            {allowStatus ? (
              <select className="select" value={values.status} onChange={(e) => update({ status: e.target.value })}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            ) : (
              <input className="input" value="Pending (default)" disabled />
            )}
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="label">Description</div>
          <textarea className="textarea" value={values.description} onChange={(e) => update({ description: e.target.value })} />
        </div>
      </div>
    </form>
  );
}
