import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Todos.css";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // 📥 Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/todos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTodos(res.data);
    } catch (err) {
      console.error("FETCH ERROR:", err.response || err.message);

      // 🚨 If token invalid → logout
      if (err.response?.status === 403) {
        handleLogout();
      }
    }
  };

  // 🔐 Protect page on load
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchTodos();
  }, []);

  // ➕ Add / ✏️ Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      if (editId) {
        await axios.put(
          `http://localhost:3000/api/todos/${editId}`,
          { title },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await axios.post(
          "http://localhost:3000/api/todos",
          { title },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setTitle("");
      setEditId(null);
      fetchTodos();
    } catch (err) {
      console.error("SUBMIT ERROR:", err.response || err.message);
    }
  };

  // ✏️ Edit
  const handleEdit = (todo) => {
    setTitle(todo.title);
    setEditId(todo.id);
  };

  // ❌ Delete one
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/todos/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Instant UI update
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error("DELETE ERROR:", err.response || err.message);
    }
  };

  // 🧹 Clear all
  const handleClearAll = async () => {
    try {
      await axios.delete("http://localhost:3000/api/todos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTodos([]);
    } catch (err) {
      console.error("CLEAR ERROR:", err.response || err.message);
    }
  };

  return (
    <div className="todos-container">
      <div className="todos-card">

        {/* HEADER */}
        <div className="todos-header">
          <h2>My Todos</h2>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* FORM */}
        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter todo..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button type="submit">
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* CLEAR ALL */}
        {todos.length > 0 && (
          <button className="clear-btn" onClick={handleClearAll}>
            Clear All
          </button>
        )}

        {/* LIST */}
        <ul className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-text">No todos yet...</p>
          ) : (
            todos.map((todo) => (
              <li className="todo-item" key={todo.id}>
                <span>{todo.title}</span>

                <div className="todo-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(todo)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

      </div>
    </div>
  );
}

export default Todos;