import { useState } from "react";
import "./App.css";

function App() {
  const [tab, setTab] = useState("all");
  const [input, setInput] = useState("");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Do coding challenges",
      active: true,
    },
    {
      id: 2,
      title: "Do coding challenges",
      active: true,
    },
    {
      id: 3,
      title: "Task done",
      active: false,
    },
  ]);

  const filteredTasks = tasks.filter((task) => {
    if (tab === "all") return true;
    if (tab === "active") return task.active;
    if (tab === "completed") return !task.active;
  });

  function addTask() {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: input.trim(),
      active: true,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            active: !task.active,
          };
        }

        return task;
      })
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function deleteAllCompleted() {
    setTasks(tasks.filter((task) => task.active));
  }

  return (
    <div className="app">
      <h1>#todo</h1>

      <div className="tabs">
        <button
          className={tab === "all" ? "active" : ""}
          onClick={() => setTab("all")}
        >
          All
        </button>

        <button
          className={tab === "active" ? "active" : ""}
          onClick={() => setTab("active")}
        >
          Active
        </button>

        <button
          className={tab === "completed" ? "active" : ""}
          onClick={() => setTab("completed")}
        >
          Completed
        </button>
      </div>

      {tab !== "completed" && (
        <div className="add-box">
          <input
            type="text"
            placeholder="add details"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask}>Add</button>
        </div>
      )}

      <div className="todo-list">
        {filteredTasks.map((task) => (
          <div
            className={`todo-item ${!task.active ? "completed" : ""}`}
            key={task.id}
          >
            <input
              type="checkbox"
              checked={!task.active}
              onChange={() => toggleTask(task.id)}
            />

            <span>{task.title}</span>

            {tab === "completed" && (
              <button
                className="delete-one"
                onClick={() => deleteTask(task.id)}
              >
                🗑
              </button>
            )}
          </div>
        ))}
      </div>

      {tab === "completed" && filteredTasks.length > 0 && (
        <button className="delete-all" onClick={deleteAllCompleted}>
          delete all
        </button>
      )}
    </div>
  );
}

export default App;