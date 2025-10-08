import React from "react";

function PostCard({ username, content }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "1rem", padding: "1rem" }}>
      <h3>@{username}</h3>
      <p>{content}</p>
    </div>
  );
}

export default PostCard;
