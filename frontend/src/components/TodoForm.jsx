// src/components/TodoForm.jsx
import React, { useState } from "react";

function TodoForm({ onAdd }) {
  const [todo, setTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;
    onAdd(todo);
    setTodo("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        placeholder="Add a todo..."
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        style={{ padding: "0.5rem", width: "70%", marginRight: "0.5rem" }}
      />
      <button type="submit" style={{ padding: "0.5rem 1rem" }}>
        Add
      </button>
    </form>
  );
}

export default TodoForm;
