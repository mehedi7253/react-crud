import { useAuth } from "../store/AuthContext";
import { Navigate } from "react-router-dom";

export default function GuestRoute({ children }) {
  const { user, loaded } = useAuth();

  if (!loaded) return <p>Loading...</p>;

  return user ? <Navigate to="/profile" replace /> : children;
}
