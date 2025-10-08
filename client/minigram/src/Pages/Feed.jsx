import React from "react";
import PostCard from "../components/PostCard";

function Feed() {
  const posts = [
    { id: 1, username: "starry", content: "Welcome to MiniGram 🚀" },
    { id: 2, username: "bliss", content: "Just posted my first update ✨" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #ff9966, #ff5e62, #ec6ead)",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#fff",
          fontSize: "2.5rem",
          fontWeight: "bold",
          marginBottom: "2rem",
          textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
        }}
      >
        MiniGram Feed 📸
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "1.5rem",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
            }}
          >
            <h3
              style={{
                margin: "0 0 0.5rem 0",
                color: "#6a11cb",
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              @{post.username}
            </h3>
            <p style={{ fontSize: "1rem", color: "#333" }}>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Feed;
