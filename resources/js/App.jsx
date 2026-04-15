import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./store/AuthContext";
import Navbar from "./components/Navbar"

import Home from "./pages/Home";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import Users from "./pages/users/Index";
import CreateUser from "./pages/users/Create";
import Login from "./auth/Login";
import Profile from "./account/Profile";
import PrivateRoute from "./routes/PrivateRoute";
import GuestRoute from "./routes/GuestRoute";

export default function App() {
    return (
        <AuthProvider>
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={
                    <GuestRoute>
                        <Home />
                    </GuestRoute>
                } />
                <Route path="/create" element={
                    <GuestRoute>
                        <Create />
                    </GuestRoute>
                } />
                <Route path="/edit/:id" element={
                    <GuestRoute>
                        <Edit />
                    </GuestRoute>
                } />

                {/* users */}
                <Route path="/users" element={
                    <PrivateRoute>
                        <Users />
                    </PrivateRoute>
                } />
                <Route path="/users/create" element={
                    <PrivateRoute>
                        <CreateUser />
                    </PrivateRoute>
                } />

                {/* auth */}
                <Route path="/login" element={
                    <GuestRoute>
                        <Login />
                    </GuestRoute>
                } />

                {/* account */}
                <Route path="/profile" element={
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                    } />
            </Routes>
        </BrowserRouter>
        </AuthProvider>
    );
}
