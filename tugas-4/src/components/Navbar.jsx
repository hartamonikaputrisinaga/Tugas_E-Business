import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navStyle = {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
  };

  return (
    <nav style={navStyle}>
      <h3>MyReactApp</h3>
      <div>
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
        <Link to="/about" style={{ color: "white", marginRight: "15px" }}>About</Link>
        <Link to="/contact" style={{ color: "white", marginRight: "15px" }}>Contact Us</Link>
        <Link to="/login" style={{ color: "white" }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
