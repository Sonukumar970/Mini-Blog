import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {
      await axiosInstance.post("/posts", {
        title,
        body,
      });

      setMessage("✅ Post Created Successfully!");

      setTitle("");
      setBody("");
    } catch (error) {
      setMessage("❌ Failed to Create Post");
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Create New Post</h1>
        <p className="form-subtitle">
          Share your thoughts with the community
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Post Title</label>

            <input
              type="text"
              placeholder="Enter post title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Post Content</label>

            <textarea
              rows="6"
              placeholder="Write your content here..."
              value={body}
              onChange={(e) =>
                setBody(e.target.value)
              }
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Publish Post
          </button>
        </form>

        {message && (
          <p className="message">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default CreatePost;