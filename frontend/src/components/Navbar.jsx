
import { useAuth } from "../context/AuthContext";
import { Sun, Moon } from "lucide-react";

function Navbar({ theme, toggleTheme }) {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated) return null;

    const firstName = user?.name?.split(" ")[0] || "User";

    const initials = user?.name
        ?.split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "U";

    return (
        <header className="topbar">

            <div className="topbar-greeting">
                <p>Welcome back, {firstName}!</p>
                <span>Here's what's happening with your expenses.</span>
            </div>

            <div className="topbar-actions">

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleTheme}
                    title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                    aria-label="Toggle theme"
                >
                    {theme === "light" ? (
                        <Moon size={20} />
                    ) : (
                        <Sun size={20} />
                    )}
                </button>

                <div className="topbar-profile">
                    <div className="profile-avatar">
                        {initials}
                    </div>

                    <div className="profile-info">
                        <span className="profile-name">{user?.name}</span>
                        <span className="profile-role">Member</span>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default Navbar;

