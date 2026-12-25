
import { useEffect, useState } from "react";
import "./App.css";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Connections from "./pages/Connections";
import Groups from "./pages/Groups";
import GroupDetails from "./pages/GroupDetails";
import Expenses from "./pages/Expenses";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function AppLayout({ theme, toggleTheme }) {
    return (
        <div className="app-layout">

            <Sidebar />

            <div className="app-main">
                <Navbar
                    theme={theme}
                    toggleTheme={toggleTheme}
                />

                <main className="app-content">
                    <Outlet />
                </main>
            </div>

        </div>
    );
}

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("splitmate-theme") || "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("splitmate-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    };

    return (
        <BrowserRouter>

            <Routes>

                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        element={
                            <AppLayout
                                theme={theme}
                                toggleTheme={toggleTheme}
                            />
                        }
                    >
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/connections" element={<Connections />} />
                        <Route path="/groups" element={<Groups />} />
                        <Route path="/groups/:id" element={<GroupDetails />} />
                        <Route path="/expenses" element={<Expenses />} />
                    </Route>
                </Route>

            </Routes>

        </BrowserRouter>
    );
}

export default App;
