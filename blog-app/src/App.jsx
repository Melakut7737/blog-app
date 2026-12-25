import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import NavBar from "./components/NavBar.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import NewPost from "./pages/NewPost.jsx";
import NotFound from "./pages/NotFound.jsx";
import PostDetail from "./pages/PostDetail.jsx";

const POSTS_API_URL = "https://dummyjson.com/posts?limit=10";
export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(POSTS_API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Request failed");
        }
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data?.posts) ? data.posts : [];
        setPosts(list);
        setError("");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Could not load posts.");
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  function handleAddPost(newPost) {
    const nextPost = {
      id: Date.now(),
      title: newPost.title.trim(),
      author: newPost.author.trim(),
      body: newPost.body.trim(),
    };
    setPosts((prev) => [nextPost, ...prev]);
  }

  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={<Home posts={posts} loading={loading} error={error} />}
          />
          <Route
            path="/posts/:id"
            element={<PostDetail posts={posts} loading={loading} error={error} />}
          />
          <Route path="/new" element={<NewPost onAddPost={handleAddPost} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}