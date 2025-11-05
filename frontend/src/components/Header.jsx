import React from "react";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("userEmail");
    navigate("/login");
    window.location.reload(); // optional to refresh the UI
  };

  return (
    <header className="header">
      <div className="logo">IT Institute</div>
      <nav className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          {/* <li><Link to="/add-course">Add Course</Link></li> */}
          <li><Link to="/schedule">Batch Schedule</Link></li>
          <li><Link to="/admission">Admission</Link></li>
          <li><Link to="/placement">Placement</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/testimonials">Testimonials</Link></li>
          {/* <li><Link to="/gallery">Gallery</Link></li> */}
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/faq">FAQs</Link></li>
            <li>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </li>
          <li><Link to="/courses" style={{ color: "#003366" }}>Courses</Link></li>

        </ul>
      </nav>
    </header>
  );
}

export default Header;
