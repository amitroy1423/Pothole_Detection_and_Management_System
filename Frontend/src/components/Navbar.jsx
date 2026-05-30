import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/authApi";
import useAuth from "../hooks/useAuth";
import "../styles/navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const { user, setUser } = useAuth();

  // Logout Function
  async function handleLogout() {

    try {

      // Call backend logout API
      await logoutUser();

      // Clear localStorage
      localStorage.removeItem("user");

      // Clear Context
      setUser(null);

      // Redirect login page
      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Logout failed");
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <div className="navbar-logo">
          <span className="logo-icon">🛣️</span>
          <span className="logo-text">Pothole Management</span>
        </div>

        <div className="navbar-right">
          {user && (
            <div className="user-info">
              <span className={`navbar-role badge badge-${user.role === 'authority' ? 'progress' : 'info'}`}>
                {user.username}
              </span>
              <button
                className="logout-button btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;