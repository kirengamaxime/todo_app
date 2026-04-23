import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password,
      });

      const token = res.data.token;

      // ✅ Save token
      localStorage.setItem("token", token);

      // ✅ Decode JWT safely
      const payload = JSON.parse(atob(token.split(".")[1]));

      // ✅ Save role
      localStorage.setItem("role", payload.role);

      console.log("Logged in as:", payload.role);

      // ✅ Redirect based on role
      if (payload.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/todos");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err.response || err.message);

      alert(
        err.response?.data?.error || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="auth-link">
          Don't have an account? <Link to="/signup">Register</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;