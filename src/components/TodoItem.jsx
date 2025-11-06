import React from "react";

const TodoItem = ({ task, onDelete, onToggle, onEdit }) => {
  return (
    <li className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg border">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4"
        />
        <span
          className={`${
            task.done ? "line-through text-gray-400" : "text-gray-800"
          }`}>
          {task.text}
        </span>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(task.id)} className="text-blue-700">
          Edit
        </button>
        <button onClick={() => onDelete(task.id)} className="text-red-700">
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
