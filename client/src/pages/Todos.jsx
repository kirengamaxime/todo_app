import { useEffect, useState } from "react";
import axios from "axios";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // ✅ Fetch todos
const fetchTodos = async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/todos");
    console.log("FETCHED TODOS:", res.data);
    setTodos(res.data);
  } catch (err) {
    console.error("FETCH ERROR:", err.response || err.message);
  }
};
  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ Add or Update todo
  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("FORM SUBMITTED");
  console.log("Title:", title);
  console.log("Edit ID:", editId);

  if (!title.trim()) return;

 try {
  if (editId) {
    console.log("UPDATING...");
    const res = await axios.put(`http://localhost:3000/api/todos/${editId}`, { title });
    console.log("UPDATE RESPONSE:", res.data);

  } else {
    console.log("ADDING...");
 await axios.post("http://localhost:3000/api/todos", { title });
    console.log("ADD RESPONSE:", res.data);
  }

  setTitle("");
  setEditId(null);
  fetchTodos();

} catch (err) {
  console.error("ERROR:", err.response || err.message);
}
};
  // ✅ Start editing
  const handleEdit = (todo) => {
    setTitle(todo.title);
    setEditId(todo.id);
  };
return (
  <div>
    <h2>Todos Page</h2>

    {/* ✅ FORM */}
    <form onSubmit={handleSubmit}>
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

    <hr />

    {/* ✅ LIST */}
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.title}
          <button onClick={() => handleEdit(todo)}>Edit</button>
        </li>
      ))}
    </ul>
  </div>
);
}

export default Todos;