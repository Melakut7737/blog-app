import { NavLink } from "react-router";

function getNavClass({ isActive }) {
  return isActive ? "nav-link nav-link--active" : "nav-link";
}

export default function NavBar() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <NavLink to="/" end className={getNavClass}>
          Home
        </NavLink>
        <NavLink to="/new" className={getNavClass}>
          New Post
        </NavLink>
        <NavLink to="/about" className={getNavClass}>
          About
        </NavLink>
      </nav>
    </header>
  );
}