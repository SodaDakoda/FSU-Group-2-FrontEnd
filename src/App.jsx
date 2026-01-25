import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import DepartmentsList from "./pages/DepartmentsList";
import DepartmentDetail from "./pages/DepartmentDetail";
import FacultyList from "./pages/FacultyList";
import FacultyDetail from "./pages/FacultyDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRegister from "./pages/AdminRegister";
import ProtectedRoute from "./components/ProtectedRoute";


export default function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "16px" }}>
        <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <Link to="/departments">Departments</Link>
          <Link to="/faculty">Faculty</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/admin/register">Register</Link>  
          <Link to="/admin/login">Login</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/departments" replace />} />
          <Route path="/departments" element={<DepartmentsList />} />
          <Route path="/departments/:id" element={<DepartmentDetail />} />
          <Route path="/faculty" element={<FacultyList />} />
          <Route path="/faculty/:id" element={<FacultyDetail />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route 
  path="/admin" 
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>

        </Routes>
      </div>
    </BrowserRouter>
  );
}
