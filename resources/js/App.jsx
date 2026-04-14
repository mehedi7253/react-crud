import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"

import Home from "./pages/Home";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import Users from "./pages/users/Index";
import CreateUser from "./pages/users/Create";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create" element={<Create />} />
                <Route path="/edit/:id" element={<Edit />} />

                {/* users */}
                <Route path="/users" element={<Users />} />
                <Route path="/users/create" element={<CreateUser />} />
            </Routes>
        </BrowserRouter>
    );
}
