import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [owner, setOwner] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tasks"));
    if (data) setTasks(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ ADD TASK WITH VALIDATION
  const addTask = () => {
    if (!owner.trim()) {
      alert("Please enter name to assign task");
      return;
    }

    if (!task.trim()) {
      alert("Please enter task");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      owner: owner,
      status: "todo",
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setOwner("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, text: editText } : t
    );
    setTasks(updated);
    setEditId(null);
  };

  const moveTask = (id, status) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, status } : t
    );
    setTasks(updated);
  };

  const renderTasks = (status) => {
    return tasks.map((t) => {
      if (t.status !== status) return null;

      return (
        <div className="card" key={t.id}>

          {/* OWNER */}
          <div className="card-header">
            <span className="owner-tag">👤 {t.owner}</span>
          </div>

          {/* CONTENT */}
          {editId === t.id ? (
            <>
              <textarea
                className="edit-box"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => saveEdit(t.id)}>Save</button>
            </>
          ) : (
            <div className="card-body">
              <strong className="task-text">{t.text}</strong>
              <p className="time">{t.createdAt}</p>
            </div>
          )}

          {/* ACTIONS */}
          <div className="actions">
            {status === "todo" && (
              <button onClick={() => moveTask(t.id, "progress")}>
                ➡ In Progress
              </button>
            )}
            {status === "progress" && (
              <button onClick={() => moveTask(t.id, "done")}>
                ➡ Done
              </button>
            )}

            <button onClick={() => editTask(t.id, t.text)}>✏️</button>
            <button onClick={() => deleteTask(t.id)}>🗑️</button>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="container">
      <h2>✨ Task Manager</h2>

      {/* INPUT SECTION */}
      <div className="input-section">

        {/* 🔥 PROFESSIONAL NAME INPUT */}
        <div className="input-box">
          <span className="icon">👤</span>
          <input
            type="text"
            placeholder="Assign to..."
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
          />
        </div>

        {/* TASK INPUT */}
        <textarea
          className="task-input"
          value={task}
          placeholder="Enter task"
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      {/* COLUMNS */}
      <div className="columns">
        <div className="column">
          <h3>To Do</h3>
          {renderTasks("todo")}
        </div>

        <div className="column">
          <h3>In Progress</h3>
          {renderTasks("progress")}
        </div>

        <div className="column">
          <h3>Done</h3>
          {renderTasks("done")}
        </div>
      </div>
    </div>
  );
}

export default App;