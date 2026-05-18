
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import Employees from "./pages/Employees";
// import AddEmployee from "./pages/AddEmployee";
// import AIRecommendation from "./pages/AIRecommendation";

// function ProtectedRoute({ children }) {
//   const token = localStorage.getItem("token");
//   return token ? children : <Navigate to="/" />;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* AUTH */}
//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* DASHBOARD */}
//         <Route path="/dashboard" element={
//           <ProtectedRoute><Dashboard /></ProtectedRoute>
//         } />

//         {/* EMPLOYEES */}
//         <Route path="/employees" element={
//           <ProtectedRoute><Employees /></ProtectedRoute>
//         } />

//         {/* ADD EMPLOYEE */}
//         <Route path="/add-employee" element={
//           <ProtectedRoute><AddEmployee /></ProtectedRoute>
//         } />

//         {/* AI */}
//         <Route path="/ai" element={
//           <ProtectedRoute><AIRecommendation /></ProtectedRoute>
//         } />

//         {/* fallback */}
//         <Route path="*" element={<Navigate to="/" />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import AIRecommendation from "./pages/AIRecommendation";

import Layout from "./components/Layout";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED ROUTES WITH HEADER */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout><Dashboard /></Layout>
          </ProtectedRoute>
        } />

        <Route path="/employees" element={
          <ProtectedRoute>
            <Layout><Employees /></Layout>
          </ProtectedRoute>
        } />

        <Route path="/add-employee" element={
          <ProtectedRoute>
            <Layout><AddEmployee /></Layout>
          </ProtectedRoute>
        } />

        <Route path="/ai" element={
          <ProtectedRoute>
            <Layout><AIRecommendation /></Layout>
          </ProtectedRoute>
        } />

      </Routes>

    </BrowserRouter>
  );
}