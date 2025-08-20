import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckAuth = ({ children, protectedRoute }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const currentToken = localStorage.getItem("token");
    setToken(currentToken);

    // Check if redirect is needed
    const needsRedirect = 
      (protectedRoute && !currentToken) || 
      (!protectedRoute && currentToken);

    if (needsRedirect) {
      // Redirect immediately without showing children
      if (protectedRoute && !currentToken) {
        navigate("/", { replace: true });
      } else if (!protectedRoute && currentToken) {
        navigate("/dashboard", { replace: true });
      }
    } else {
      // Only set loading to false if no redirect is needed
      setLoading(false);
    }

    const handleStorageChange = () => {
      const newToken = localStorage.getItem("token");
      setToken(newToken);
      
      // Handle redirects on storage change
      if (protectedRoute && !newToken) {
        navigate("/", { replace: true });
      } else if (!protectedRoute && newToken) {
        navigate("/dashboard", { replace: true });
      }
    };

    // Listen for changes in other tabs
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [protectedRoute, navigate]);

  // Show loading while checking auth or while redirecting
  if (loading) {
    return <div>Loading...</div>;
  }
  return children;
};

export default CheckAuth;