import { Link } from "react-router";

export default function About() {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>
        This multi-page React blog app was built for Dev Bootcamp Session 4
        (Hooks, Routing, and Forms) to practice client-side routing,
        API data loading with <code>useEffect</code>, and controlled form
        validation[cite: 1, 12].
      </p>
      <Link to="/">Back to posts</Link>
    </section>
  );
}