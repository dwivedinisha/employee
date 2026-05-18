
// import { useState } from "react";
// import API from "../services/api";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });

//   const login = async () => {
//     const res = await API.post("/auth/login", form);
//     localStorage.setItem("token", res.data.token);
//     navigate("/dashboard");
//   };

//   return (
//     <div className="center" style={{ height: "100vh" }}>
//       <div className="card">
//         <div className="title">Login</div>

//         <input placeholder="Email"
//           onChange={(e) => setForm({ ...form, email: e.target.value })} />

//         <input type="password" placeholder="Password"
//           onChange={(e) => setForm({ ...form, password: e.target.value })} />

//         <button onClick={login}>Login</button>

//         <p style={{ marginTop: 10 }}>
//           New user? <Link to="/signup" style={{ color: "#60a5fa" }}>Signup</Link>
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-wrapper">

      {/* LEFT PANEL */}
      <div className="login-left">
        <h1>AI Employee System</h1>
        <p>Smart HR Analytics • AI Recommendations • Performance Tracking</p>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">

        <div className="login-card">
          <h2>Welcome Back 👋</h2>
          <p>Login to access your dashboard</p>

          <input
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button onClick={login}>Login</button>

          <p className="signup-text">
            New here?{" "}
            <Link to="/signup">Create account</Link>
          </p>
        </div>

      </div>
    </div>
  );
}