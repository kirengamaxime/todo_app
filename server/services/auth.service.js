import db from "../config/db.config.js";

// 🔍 Find user by email
export const findUserByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0];
};

// 🔍 Find user by ID (NEW)
export const findUserById = async (id) => {
  const [rows] = await db.query(
    "SELECT id, email, role FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

// ➕ Create user (WITH ROLE)
export const createUser = async (email, password, role = "user") => {
  const [result] = await db.query(
    "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
    [email, password, role]
  );
  return result;
};

// 👥 Get all users
export const getAllUsers = async () => {
  const [rows] = await db.query(
    "SELECT id, email, role FROM users ORDER BY id DESC"
  );
  return rows;
};

// ❌ Delete user (SAFE VERSION)
export const deleteUser = async (id, currentUserId) => {
  // 🔍 Check target user
  const [rows] = await db.query(
    "SELECT id, role FROM users WHERE id = ?",
    [id]
  );

  const user = rows[0];

  if (!user) {
    throw new Error("User not found");
  }

  // 🚫 Prevent deleting yourself
  if (user.id === currentUserId) {
    throw new Error("You cannot delete your own account");
  }

  // 🚫 Prevent deleting another admin (optional)
  if (user.role === "admin") {
    throw new Error("Cannot delete another admin");
  }

  const [result] = await db.query(
    "DELETE FROM users WHERE id = ?",
    [id]
  );

  return result;
};