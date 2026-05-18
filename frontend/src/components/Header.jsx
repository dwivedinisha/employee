import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="header">

      <div className="logo">
        AI HR System
      </div>

      <div className="nav-links">

        <Link to="/dashboard">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/add-employee">Add Employee</Link>
        <Link to="/ai">AI Insights</Link>

      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

    </div>
  );
}