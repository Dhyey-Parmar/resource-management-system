import { Link } from "react-router-dom";
import { useAuth } from "./authorization.jsx";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/dashboard" className="logo-link">
        RMS
      </Link>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/buildings">Buildings</Link></li>
        <li><Link to="/resources">Resources</Link></li>
        <li><Link to="/storage">Storage</Link></li>
        <li><Link to="/bookings">Bookings</Link></li>
        <li><Link to="/maintenance">Maintenance</Link></li>
        <li><Link to="/facilities">Facilities</Link></li>

        {user.role === "admin" && (
          <>
            <li><Link to="/users">Users</Link></li>
            <li><Link to="/reports">Reports</Link></li>
            <li><Link to="/resource-types">Resource Types</Link></li>
          </>
        )}
      </ul>

      {/* Auth Section */}
      <div className="auth">
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-role">{user.role}</span>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
