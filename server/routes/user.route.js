import express from "express";
import { getUsers, removeUser } from "../controller/user.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// 👥 Get all users
router.get("/", verifyToken, getUsers);

// ❌ Delete user
router.delete("/:id", verifyToken, removeUser);

export default router;