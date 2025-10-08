import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      background: "linear-gradient(90deg, #111827, #1f2937)", // sleek dark gradient
      color: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
    }}>
      {/* Brand / Logo */}
      <div style={{ fontSize: "1.5rem", fontWeight: "bold", letterSpacing: "1px" }}>
        MiniGram
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link
          to="/"
          style={{
            color: "#f9fafb",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: "500",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.color = "#60a5fa")}
          onMouseOut={(e) => (e.target.style.color = "#f9fafb")}
        >
          Feed
        </Link>
        <Link
          to="/create"
          style={{
            color: "#f9fafb",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: "500",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.color = "#60a5fa")}
          onMouseOut={(e) => (e.target.style.color = "#f9fafb")}
        >
          Create Post
        </Link>
        <Link
          to="/profile"
          style={{
            color: "#f9fafb",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: "500",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.color = "#60a5fa")}
          onMouseOut={(e) => (e.target.style.color = "#f9fafb")}
        >
          Profile
        </Link>
        <Link
          to="/login"
          style={{
            color: "#f9fafb",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: "500",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.color = "#60a5fa")}
          onMouseOut={(e) => (e.target.style.color = "#f9fafb")}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
