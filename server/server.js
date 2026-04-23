import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import todoRoutes from "./routes/todoRoute.js";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";

dotenv.config();

const app = express(); // ✅ create app FIRST

// ✅ middleware
app.use(express.json());
app.use(cors());

// ✅ routes (AFTER app is created)
app.use("/api/todos", todoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes); // ✅ moved here

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});