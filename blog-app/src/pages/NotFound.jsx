import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404 — Page Not Found</h1>
      <p>That route does not exist in this blog app.</p>
      <Link to="/">Go back home</Link>
    </section>
  );
}