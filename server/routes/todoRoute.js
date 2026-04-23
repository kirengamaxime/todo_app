import express from "express";
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  deleteAllTodos
} from "../controller/todo.controller.js";

import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// ✅ ROUTES (prefix already /api/todos in server.js)

router.get("/", verifyToken, getAllTodos);
router.post("/", verifyToken, createTodo);
router.put("/:id", verifyToken, updateTodo);
router.delete("/:id", verifyToken, deleteTodo);

// ⭐ CLEAR ALL TODOS
router.delete("/", verifyToken, deleteAllTodos);

export default router;