import db from "../config/db.config.js";

// ✅ GET ALL TODOS
export const getTodos = async () => {
  const [rows] = await db.query("SELECT * FROM todos");
  return rows;
};

// ✅ CREATE TODO
export const createTodo = async (title) => {
  const [result] = await db.query(
    "INSERT INTO todos (title) VALUES (?)",
    [title]
  );
  return result;
};

// ✅ UPDATE TODO
export const updateTodo = async (id, title) => {
  const [result] = await db.query(
    "UPDATE todos SET title = ? WHERE id = ?",
    [title, id]
  );
  return result;
};

// ✅ DELETE TODO  ⭐ (THIS WAS MISSING)
export const deleteTodo = async (id) => {
  const [result] = await db.query(
    "DELETE FROM todos WHERE id = ?",
    [id]
  );
  return result;
};
export const deleteAllTodos = async () => {
  const [result] = await db.query("DELETE FROM todos");
  return result;
};