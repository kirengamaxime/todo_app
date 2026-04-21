import * as todoService from "../services/todo.services.js";

// In todo.controller.js
export const getAllTodos = async (req, res) => {
  try {
    const todos = await todoService.getTodos();
    res.json(todos);
  } catch (err) {
    console.error("FULL ERROR:", err); // This will show more details
    console.error("ERROR MESSAGE:", err.message);
    console.error("ERROR STACK:", err.stack);
    res.status(500).json({ 
      message: err.message, // Send actual error message
      stack: err.stack 
    });
  }
};

// ✅ CREATE
export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const result = await todoService.createTodo(title);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ UPDATE
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const result = await todoService.updateTodo(id, title);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ DELETE
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await todoService.deleteTodo(id);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};