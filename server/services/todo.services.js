import db from "../config/db.config.js";

export const getTodos = async () => {
  const [rows] = await db.query("SELECT * FROM todos");
  return rows;
};

export const createTodo = async (title) => {
  const [result] = await db.query(
    "INSERT INTO todos (title) VALUES (?)",
    [title]
  );
  return result;
};

export const updateTodo = async (id, title) => {
  const [result] = await db.query(
    "UPDATE todos SET title = ? WHERE id = ?",
    [title, id]
  );
  return result;
};