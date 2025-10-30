// src/components/TaskManager.tsx
import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { updateDoc } from "firebase/firestore";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

interface Task {
  id?: string;
  title: string;
  status: string; // e.g. "Pending" or "Done"
}
const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  const tasksCollection = collection(db, "tasks");

  // Load tasks from Firestore
  const loadTasks = async () => {
    const snapshot = await getDocs(tasksCollection);
    const taskList = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Task[];
    setTasks(taskList);
  };

  // Add new task
  const addTask = async () => {
    if (!newTask.trim()) return;
    await addDoc(tasksCollection, { title: newTask, status: "Pending" });
    setNewTask("");
    loadTasks();
  };

  // Delete a task
  
  const deleteTask = async (id: string) => {
    const taskDoc = doc(db, "tasks", id);
    await deleteDoc(taskDoc);
    loadTasks();
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
  const taskDoc = doc(db, "tasks", id);
  const newStatus = currentStatus === "Pending" ? "Done" : "Pending";
  await updateDoc(taskDoc, { status: newStatus });
  loadTasks();
};
  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>📝 TaskMate</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task"
          style={{ padding: 8, width: 200 }}
        />
        <button onClick={addTask} style={{ marginLeft: 10, padding: 8 }}>
          Add Task
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
{tasks.map((task) => (
  <li key={task.id} style={{ marginBottom: 10 }}>
    <strong>{task.title}</strong> — <em>{task.status}</em>{" "}
    <button onClick={() => toggleStatus(task.id!, task.status)}>🔁</button>
    <button onClick={() => deleteTask(task.id!)}>❌</button>
  </li>
))}
      </ul>
    </div>
  );
};

export default TaskManager;
