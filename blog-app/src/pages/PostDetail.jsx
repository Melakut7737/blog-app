import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

const POST_BY_ID_URL = "https://dummyjson.com/posts";

export default function PostDetail({ posts, loading, error }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const sharedPost = posts.find((post) => String(post.id) === id);
  const [fetchedPost, setFetchedPost] = useState(null);
  const [fetchingDirect, setFetchingDirect] = useState(false);
  const [notFoundDirect, setNotFoundDirect] = useState(false);

  useEffect(() => {
    if (sharedPost || loading || !id) {
      return;
    }

    const controller = new AbortController();
    setFetchingDirect(true);
    setNotFoundDirect(false);

    fetch(`${POST_BY_ID_URL}/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (res.status === 404) {
          setNotFoundDirect(true);
          return null;
        }
        if (!res.ok) {
          throw new Error("Failed to fetch post");
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.id) {
          setFetchedPost(data);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setNotFoundDirect(true);
        }
      })
      .finally(() => {
        setFetchingDirect(false);
      });

    return () => controller.abort();
  }, [id, loading, sharedPost]);

  const post = sharedPost || fetchedPost;

  if (loading || fetchingDirect) {
    return (
      <section aria-busy="true">
        <p>Loading post...</p>
      </section>
    );
  }

  if (!post) {
    return (
      <section>
        <h1>Post not found</h1>
        <p>{error || (notFoundDirect ? "No post matches that ID." : "Unavailable.")}</p>
        <Link to="/">Back to posts</Link>
      </section>
    );
  }

  return (
    <article className="post-detail">
      <button type="button" onClick={() => navigate("/")}>
        Back to posts
      </button>
      <h1>{post.title}</h1>
      {post.author && <p className="post-meta">By {post.author}</p>}
      <p>{post.body}</p>
    </article>
  );
}