import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span>❄️</span> WarmHands
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/browse">Browse Donations</a>
        <a href="/about">About</a>
        <a href="/login">Login</a>
        <a href="/donate" className="nav-button">
          Donate Now
        </a>
      </div>
    </nav>
  );
}

export default Navbar;