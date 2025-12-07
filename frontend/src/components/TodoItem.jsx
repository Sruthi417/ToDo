// src/components/TodoItem.jsx
import React from "react";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "0.5rem",
      }}
    >
      <span
        onClick={() => onToggle(todo)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {todo.todo}
      </span>
      <button onClick={() => onDelete(todo._id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
