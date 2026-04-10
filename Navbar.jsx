import { Link, useLocation } from "react-router-dom";
import "../Navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <div className="navbar">
      <h2 className="logo">Quiz App</h2>

      <div className="nav-links">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">Home</Link>

        <Link className={location.pathname === "/dashboard" ? "active" : ""} to="/dashboard">
          Dashboard
        </Link>

        <Link className={location.pathname.includes("/quiz") ? "active" : ""} to="/quiz/DataStructure">
          Quiz
        </Link>

        <Link className={location.pathname === "/result" ? "active" : ""} to="/result">
          Result
        </Link>

        <Link className={location.pathname === "/review" ? "active" : ""} to="/review">
          Review
        </Link>

        <Link className={location.pathname === "/login" ? "active" : ""} to="/login">
          Login
        </Link>

        <Link className={location.pathname === "/admin" ? "active" : ""} to="/admin">
          Admin
        </Link>
      </div>
    </div>
  );
}