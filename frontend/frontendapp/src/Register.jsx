import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({ username:"", password:"", email:"" });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8081/api/users/register", user);
    alert("Registered Successfully");
    nav("/");
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>

      <input placeholder="Username"
        onChange={e=>setUser({...user, username:e.target.value})} />

      <input placeholder="Email"
        onChange={e=>setUser({...user, email:e.target.value})} />

      <input placeholder="Password"
        onChange={e=>setUser({...user, password:e.target.value})} />

      <button>Register</button>
    </form>
  );
}

export default Register;