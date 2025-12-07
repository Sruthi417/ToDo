// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../api/Todo_api";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  // load todos once when component mounts
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await getTodos();
        setTodos(res.data);
      } catch (err) {
        console.error("Error fetching todos:", err.message);
        alert("Failed to fetch todos");
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  // create new todo
  const handleAdd = async (todoText) => {
    try {
      const res = await createTodo(todoText);
      const created = res.data;
      // Option 1: use POST response; no extra GET
      setTodos((prev) => [created, ...prev]);
    } catch (err) {
      console.error("Error creating todo:", err.message);
      alert("Failed to create todo");
    }
  };

  // toggle completed
  const handleToggle = async (todo) => {
    try {
      const res = await updateTodo(todo._id, {
        completed: !todo.completed,
      });
      const updated = res.data;

      setTodos((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
    } catch (err) {
      console.error("Error updating todo:", err.message);
      alert("Failed to update todo");
    }
  };

  // delete todo
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      // remove from UI
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err.message);
      alert("Failed to delete todo");
    }
  };

  if (loading) {
    return <p>Loading todos...</p>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h1>My ToDo List</h1>
      <TodoForm onAdd={handleAdd} />
      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Home;
