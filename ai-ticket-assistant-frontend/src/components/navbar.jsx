import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function NavBar() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    const navigate = useNavigate();

    useEffect(() => {
        const syncAuth = () => {
            setToken(localStorage.getItem("token"));
            const stored = localStorage.getItem("user");
            setUser(stored ? JSON.parse(stored) : null);
        };

        window.addEventListener("local-storage", syncAuth);
        return () => window.removeEventListener("local-storage", syncAuth);
    }, []);

    const handleLogout = async () => {
        try {
            await fetch(`${import.meta.env.VITE_SERVER_URL}/auth/logout`, {
                method: "POST",
            }).catch(() => {});

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.dispatchEvent(new Event("local-storage")); // 🔑 trigger re-render
            navigate("/", { replace: true });
        } catch (err) {
            console.error("Logout failed:", err);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.dispatchEvent(new Event("local-storage"));
            navigate("/", { replace: true });
        }
    };

    return (
        <div className="navbar bg-base-200">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost text-xl">
                    Ticket AI
                </Link>
            </div>
            <div className="flex gap-2">
                {!token ? (
                    <>
                        <Link to="/signup">SignUp</Link>
                        <Link to="/login">Login</Link>
                    </>
                ) : (
                    <>
                        <p>Hi, {user?.email}</p>
                        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
                        <button onClick={handleLogout} className="btn btn-sm">
                            Logout
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
