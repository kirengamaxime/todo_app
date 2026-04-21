import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000/api/todos";

function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();

  const getToken = () => localStorage.getItem("token");

  const fetchTodos = async () => {
    try {
      setIsLoading(true);

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setTodos(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const token = getToken();

    if (!token) {
      navigate("/");
    } else {
      fetchTodos();
    }
  }, []);

  const addTodo = async () => {
    if (!title) return;

    try {
      await axios.post(
        API_URL,
        { title },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setTitle("");
      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  const updateTodo = async () => {
    if (!title || !editingId) return;

    try {
      await axios.put(
        `${API_URL}/${editingId}`,
        { title },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setTitle("");
      setEditingId(null);
      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>TODO APP</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="add todo"
      />

      <button onClick={editingId ? updateTodo : addTodo}>
        {editingId ? "Update" : "Add"}
      </button>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        todos.map((todo) => (
          <div key={todo._id}>
            <p>{todo.title}</p>

            <button onClick={() => deleteTodo(todo._id)}>
              Delete
            </button>

            <button
              onClick={() => {
                setTitle(todo.title);
                setEditingId(todo._id);
              }}
            >
              Edit
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;