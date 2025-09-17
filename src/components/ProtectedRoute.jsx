import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const storedUser = JSON.parse(localStorage.getItem("userinfo"));

  if (!storedUser || !storedUser.username) {
    return <Navigate to="/login" replace />;
  }

  return children; 
}

export default ProtectedRoute;
