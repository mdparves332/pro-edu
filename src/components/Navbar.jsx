import { NavLink } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="logo">
                <FaGraduationCap />
                <span>Pro Edu</span>
            </NavLink>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/courses">Courses</NavLink>
                <NavLink to="/deals">Deals</NavLink>
                <NavLink to="/success">Success</NavLink>
                <NavLink to="/about">About</NavLink>
            </div>

            <NavLink to="/register" className="register-btn">
                Register
            </NavLink>
        </nav>
    );
}

export default Navbar;
