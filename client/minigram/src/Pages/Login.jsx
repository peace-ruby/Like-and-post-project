import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("token", "dummyToken"); // replace later with real API
    alert("Logged in successfully!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1d2671, #c33764)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.1)",
          top: "-100px",
          left: "-100px",
          filter: "blur(80px)",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.15)",
          bottom: "-120px",
          right: "-100px",
          filter: "blur(100px)",
        }}
      ></div>

      {/* Glassmorphism card */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          padding: "3rem",
          width: "100%",
          maxWidth: "400px",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Welcome Back 👋</h2>
        <p style={{ marginBottom: "2rem", color: "rgba(255,255,255,0.7)" }}>
          Login to continue to <strong>MiniGram</strong>
        </p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "0.9rem",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.2)",
              color: "#fff",
              fontSize: "1rem",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: "0.9rem",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.2)",
              color: "#fff",
              fontSize: "1rem",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "1rem",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(90deg, #ff9966, #ff5e62)",
              color: "#fff",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Login
          </button>
        </form>

        <p style={{ marginTop: "1.5rem", fontSize: "0.9rem" }}>
          Don’t have an account?{" "}
          <a href="/register" style={{ color: "#ffd369", fontWeight: "bold", textDecoration: "none" }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
