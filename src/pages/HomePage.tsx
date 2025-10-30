import React, { useState } from 'react';

export default function HomePage() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>TaskMate</h1>
      <input
        type="text"
        value={input}
        placeholder="Add new task"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginTop: 10 }}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}
