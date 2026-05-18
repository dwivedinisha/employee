
// import { useEffect, useState } from "react";
// import API from "../services/api";

// export default function Employees() {
//   const [employees, setEmployees] = useState([]);

//   const fetchData = async () => {
//     const res = await API.get("/employees");
//     setEmployees(res.data);
//   };

//   const remove = async (id) => {
//     await API.delete(`/employees/${id}`);
//     fetchData();
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <div style={{ padding: 30 }}>
//       <div className="title">Employees</div>

//       <div className="row">
//         {employees.map((e) => (
//           <div key={e._id} className="card" style={{ width: 250 }}>
//             <h3>{e.name}</h3>
//             <p>Dept: {e.department}</p>
//             <p>Score: {e.performanceScore}</p>

//             <button onClick={() => remove(e._id)}>Delete</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const fetchData = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Employee Performance Analytics</h2>

      {/* 🔥 DEBUG (REMOVE LATER IF YOU WANT) */}
      <p>Total Employees: {employees.length}</p>

      {/* 🔥 FIXED CHART CONTAINER */}
      <div style={{ width: "100%", height: 350, marginTop: 30 }}>
        
        {employees.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={employees}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="performanceScore" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No data available</p>
        )}

      </div>
    </div>
  );
}