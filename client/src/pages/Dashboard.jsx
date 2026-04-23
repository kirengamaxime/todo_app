import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // 🔒 Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 👥 Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data);
    } catch (err) {
      console.error("FETCH USERS ERROR:", err);

      if (err.response?.status === 403) {
        handleLogout();
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ❌ Delete User
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?"))
      return;

    try {
      await axios.delete(`http://localhost:3000/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // ⚡ update UI instantly
      setUsers((prev) => prev.filter((user) => user.id !== id));

    } catch (err) {
      console.error("DELETE USER ERROR:", err);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        {/* HEADER */}
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <button onClick={handleLogout}>Logout</button>
        </div>

        {/* CONTENT */}
        <div className="dashboard-content">
          <h2>Users List</h2>

          {users.length === 0 ? (
            <p>No users found</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;