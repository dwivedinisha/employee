
// import { useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const signup = async () => {
//     await API.post("/auth/signup", form);
//     navigate("/");
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>Signup</h1>

//       <input placeholder="Name"
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />
//       <br />

//       <input placeholder="Email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <br />

//       <input type="password" placeholder="Password"
//         onChange={(e) => setForm({ ...form, password: e.target.value })}
//       />
//       <br />

//       <button onClick={signup}>Signup</button>
//     </div>
//   );
// }
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const signup = async () => {
    await API.post("/auth/signup", form);
    navigate("/");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Signup</h1>

      <input placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <button onClick={signup}>Signup</button>
    </div>
  );
}