import { Link } from "react-router";

export default function Home({ posts, loading, error }) {
  if (loading) {
    return (
      <section aria-busy="true">
        <h1>Posts</h1>
        <p>Loading posts...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section role="alert">
        <h1>Posts</h1>
        <p>{error}</p>
      </section>
    );
  }

  if (!posts.length) {
    return (
      <section>
        <h1>Posts</h1>
        <p>No posts yet.</p>
        <Link to="/new">Create the first post</Link>
      </section>
    );
  }

  return (
    <section>
      <header className="home-hero">
        <h1>Welcome</h1>
        <p>
          Ideas, notes, and stories worth reading. Browse a post below or add
          your own thought.
        </p>
      </header>

      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id} className="post-card">
            <article>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              {post.author && <p className="post-meta">By {post.author}</p>}
              <p>{post.body}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}