
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const card = {
//     background: "#1e293b",
//     padding: 30,
//     margin: 10,
//     borderRadius: 10,
//     cursor: "pointer",
//     display: "inline-block"
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>HR Dashboard</h1>

//       <div>
//         <div style={card} onClick={() => navigate("/employees")}>
//           Employees
//         </div>

//         <div style={card} onClick={() => navigate("/add-employee")}>
//           Add Employee
//         </div>

//         <div style={card} onClick={() => navigate("/ai")}>
//           AI Analysis
//         </div>
//       </div>
//     </div>
//   );
// }
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 30 }}>
      <div className="title">HR Dashboard</div>

      <div className="row">

        <div className="card" onClick={() => navigate("/employees")}
          style={{ cursor: "pointer", width: 200 }}>
          📊 Employees
        </div>

        <div className="card" onClick={() => navigate("/add-employee")}
          style={{ cursor: "pointer", width: 200 }}>
          ➕ Add Employee
        </div>

        <div className="card" onClick={() => navigate("/ai")}
          style={{ cursor: "pointer", width: 200 }}>
          🤖 AI Insights
        </div>

      </div>
    </div>
  );
}