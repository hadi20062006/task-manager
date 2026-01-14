import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateTask from "./pages/CreateTask.jsx";
import EditTask from "./pages/EditTask.jsx";

export default function App() {
  return (
    <div className="container">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <div className="main">
        <div className="header">
          <Header />
        </div>

        <div className="page">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<CreateTask />} />
            <Route path="/edit/:id" element={<EditTask />} />
            <Route path="*" element={<div className="card"><div className="card-inner">Not found.</div></div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

