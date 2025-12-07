// src/api/todoApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/v1", // matches your server + router prefix
});

// GET all todos
export const getTodos = () => API.get("/");

// POST create new todo
export const createTodo = (todoText) =>
  API.post("/", { todo: todoText });

// PUT update todo (toggle/edit)
export const updateTodo = (id, data) =>
  API.put(`/${id}`, data);

// DELETE remove todo
export const deleteTodo = (id) =>
  API.delete(`/${id}`);
