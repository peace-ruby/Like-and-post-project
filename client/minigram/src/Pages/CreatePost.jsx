import React, { useState } from "react";

function CreatePost() {
  const [content, setContent] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    alert(`Post created: ${content}`);
    setContent("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f4f9",
        fontFamily: "Arial, sans-serif",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "2rem",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        <h2
          style={{
            marginBottom: "1.5rem",
            textAlign: "center",
            color: "#333",
            fontSize: "1.8rem",
          }}
        >
          Create a Post ✍️
        </h2>
        <form onSubmit={handleCreate}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows="5"
            style={{
              width: "100%",
              padding: "1rem",
              border: "1px solid #ccc",
              borderRadius: "8px",
              resize: "none",
              fontSize: "1rem",
              outline: "none",
              marginBottom: "1rem",
            }}
            required
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "0.8rem",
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
            Post
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
