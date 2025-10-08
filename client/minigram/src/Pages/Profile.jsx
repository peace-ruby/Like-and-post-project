import React from "react";

function Profile() {
  const username = "starry"; // later fetch from API
  const email = "starry@example.com";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        fontFamily: "Arial, sans-serif",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "15px",
          padding: "2rem",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            margin: "0 auto 1.5rem",
            background: "linear-gradient(135deg, #6a11cb, #2575fc)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "2rem",
            fontWeight: "bold",
            color: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          {username.charAt(0).toUpperCase()}
        </div>

        <h2 style={{ marginBottom: "0.5rem", color: "#333" }}>{username}</h2>
        <p style={{ marginBottom: "1.5rem", color: "#555" }}>{email}</p>

        <button
          style={{
            padding: "0.8rem 1.2rem",
            background: "#6a11cb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "background 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#4a0d9f")}
          onMouseOut={(e) => (e.target.style.background = "#6a11cb")}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}

export default Profile;
