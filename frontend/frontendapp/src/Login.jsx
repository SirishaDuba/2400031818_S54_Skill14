import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({ username:"", password:"" });
  const nav = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:8081/api/users/login",
      user
    );

    if (res.data) {
      localStorage.setItem("userId", res.data.id);
      nav("/home");
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <form onSubmit={login}>
      <h2>Login</h2>

      <input placeholder="Username"
        onChange={e=>setUser({...user, username:e.target.value})} />

      <input placeholder="Password"
        onChange={e=>setUser({...user, password:e.target.value})} />

      <button>Login</button>

      <p>New user? <Link to="/register">Register</Link></p>
    </form>
  );
}

export default Login;