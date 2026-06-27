import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";


function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const response = await axiosInstance.get(
          `/posts?_page=${page}&_limit=5`
        );
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    getPosts();
  }, [page]);

  return (
    <div className="home-page">
      <div className="blog-container">
        <div className="blog-header">
          <h1>Mini Blog</h1>
          <p>Read and explore our latest blog posts</p>
        </div>

        <div className="posts-list">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <Link
                to={`/posts/${post.id}`}
                className="post-link"
              >
                📄 {post.title}
              </Link>
              <span className="arrow">›</span>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <span className="page-number">
            {page}
          </span>

          <button
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <footer className="footer">
        © 2026 Mini Blog. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;