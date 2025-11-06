import React, { useEffect, useState } from "react";

const TodoInput = ({ onAdd, editTask, setEditId }) => {
  const [taskText, setTaskText] = useState("");

  useEffect(() => {
    if (editTask) setTaskText(editTask.text);
  }, [editTask]);

  const handleAdd = () => {
    onAdd(taskText);
    setTaskText("");
    setEditId(null);
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Enter your task..."
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        {editTask ? "Update" : "Add"}
      </button>
    </div>
  );
};

export default TodoInput;
