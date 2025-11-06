import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, onDelete, onToggle, onEdit, onClearAll }) => {
  return (
    <>
      {tasks.length > 0 ? (
        <>
          <ul className="space-y-2">
            {tasks.map((t) => (
              <TodoItem
                key={t.id}
                task={t}
                onDelete={onDelete}
                onToggle={onToggle}
                onEdit={onEdit}
              />
            ))}
          </ul>

          <button
            onClick={onClearAll}
            className="mt-4 w-full bg-pink-500 text-white py-2 rounded-lg "
          >
            Delete All
          </button>
        </>
      ) : (
        <p className="text-gray-500 text-center">No tasks yet</p>
      )}
    </>
  );
};

export default TodoList;
