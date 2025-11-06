import React, { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAddOrUpdate = (taskText) => {
    if (!taskText.trim()) {
      return;
    }

    if (editId) {
      setTasks(
        tasks.map((t) => (t.id === editId ? { ...t, text: taskText } : t))
      );
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: taskText, done: false }]);
    }
  };

  const handleDelete = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const handleToggle = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleEdit = (id) => {
    setEditId(id);
  };

  const handleClearAll = () => setTasks([]);

  const editTask = tasks.find((t) => t.id === editId);

  return (
    <div className="min-h-screen bg-cyan-100 flex flex-col items-center p-6">
      <div className="w-full max-w-md bg-amber-400 rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>

        <TodoInput
          onAdd={handleAddOrUpdate}
          editTask={editTask}
          setEditId={setEditId}
        />

        <TodoList
          tasks={tasks}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onClearAll={handleClearAll}
        />
      </div>
    </div>
  );
};

export default App;
