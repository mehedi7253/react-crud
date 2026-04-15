import { useAuth } from "../store/AuthContext";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const { user, loaded } = useAuth();
  if (!loaded) return <p>Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}
