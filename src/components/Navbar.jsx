// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={navStyle}>
      <h2>Employee App</h2>
      <div>
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/employee-form">Employee Form</Link>
      </div>
    </nav>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  backgroundColor: "#1976d2",
  color: "white",
};

const linkStyle = {
  marginLeft: "20px",
  textDecoration: "none",
  color: "white",
};

export default Navbar;
