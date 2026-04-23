import * as todoService from "../services/todo.services.js";

// ✅ GET ALL TODOS
export const getAllTodos = async (req, res) => {
  try {
    const todos = await todoService.getTodos();
    res.json(todos);
  } catch (err) {
    console.error("GET TODOS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ CREATE TODO
export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const result = await todoService.createTodo(title);

    res.json({
      message: "Todo created successfully",
      id: result.insertId,
    });
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ UPDATE TODO
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const result = await todoService.updateTodo(id, title);

    res.json({
      message: "Todo updated successfully",
      result,
    });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ DELETE ONE TODO
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    await todoService.deleteTodo(id);

    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ DELETE ALL TODOS
export const deleteAllTodos = async (req, res) => {
  try {
    await todoService.deleteAllTodos();

    res.json({ message: "All todos deleted successfully" });
  } catch (err) {
    console.error("DELETE ALL ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};