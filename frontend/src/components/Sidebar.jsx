
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
    const { logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    if (!isAuthenticated) return null;

    const navItems = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Connections", path: "/connections" },
        { name: "Groups", path: "/groups" },
        { name: "Expenses", path: "/expenses" }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>SplitMate</h2>
                <span>Manage money together</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/dashboard"}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">
                <button
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    Log out
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;
