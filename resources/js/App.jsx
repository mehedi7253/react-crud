import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"

import Home from "./pages/Home";
import Create from "./pages/Create";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <div style={{ padding: 20 }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<Create />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
