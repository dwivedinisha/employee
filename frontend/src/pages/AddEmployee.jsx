// import { useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";

// export default function AddEmployee() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     department: "",
//     skills: "",
//     performanceScore: "",
//     experience: ""
//   });

//   const submit = async () => {
//     const payload = {
//       ...form,
//       skills: form.skills.split(","),
//       performanceScore: Number(form.performanceScore),
//       experience: Number(form.experience)
//     };

//     await API.post("/employees", payload);
//     navigate("/employees");
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>Add Employee</h1>

//       <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
//       <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
//       <input placeholder="Department" onChange={e => setForm({...form, department: e.target.value})} />
//       <input placeholder="Skills (comma)" onChange={e => setForm({...form, skills: e.target.value})} />
//       <input placeholder="Score" onChange={e => setForm({...form, performanceScore: e.target.value})} />
//       <input placeholder="Experience" onChange={e => setForm({...form, experience: e.target.value})} />

//       <button onClick={submit}>Add</button>
//     </div>
//   );
// }
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const navigate = useNavigate();

  const [form, setForm] = useState({});

  const submit = async () => {
    await API.post("/employees", {
      ...form,
      skills: form.skills?.split(",")
    });

    navigate("/employees");
  };

  return (
    <div style={{ padding: 30 }}>
      <div className="title">Add Employee</div>

      <div className="card" style={{ width: 350 }}>
        <input placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input placeholder="Department"
          onChange={(e) => setForm({ ...form, department: e.target.value })} />

        <input placeholder="Skills"
          onChange={(e) => setForm({ ...form, skills: e.target.value })} />

        <input placeholder="Score"
          onChange={(e) => setForm({ ...form, performanceScore: e.target.value })} />

        <input placeholder="Experience"
          onChange={(e) => setForm({ ...form, experience: e.target.value })} />

        <button onClick={submit}>Save</button>
      </div>
    </div>
  );
}