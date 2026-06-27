import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function PostDetail() {
  const { id } = useParams();

  const {
    data: post,
    loading,
    error,
  } = useFetch(`/posts/${id}`);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}

export default PostDetail;