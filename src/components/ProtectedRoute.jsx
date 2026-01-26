import { Navigate } from "react-router-dom";
import { getAdminToken } from "../api/admin";

export default function ProtectedRoute({ children }) {
  const token = getAdminToken();
  
  if (!token) {
    // No token = not logged in = redirect to login
    return <Navigate to="/admin/login" replace />;
  }
  
  // Has token = logged in = show the page
  return children;
}
