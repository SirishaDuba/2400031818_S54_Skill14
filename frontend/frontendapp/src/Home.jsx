import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Home() {
  const nav = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("userId")) {
      nav("/");
    }
  }, []);

  return (
    <div>
      <h2>Home</h2>

      <Link to="/profile">Go to Profile</Link>
      <br/><br/>

      <button onClick={() => {
        localStorage.clear();
        nav("/");
      }}>
        Logout
      </button>
    </div>
  );
}

export default Home;