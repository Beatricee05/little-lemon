import { useState } from "react";
import { NavLink } from "react-router-dom";

// Navigation items in one place so they are easy to maintain.
export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/#about", label: "About" },
  { to: "/#menu", label: "Menu" },
  { to: "/booking", label: "Reservations" },
  { to: "/#order", label: "Order Online" },
  { to: "/#login", label: "Login" },
];

/**
 * Main navigation. On small screens the links collapse behind
 * an accessible hamburger toggle button.
 */
function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-list"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
      </button>
      <ul id="nav-list" className={open ? "nav-list open" : "nav-list"}>
        {navLinks.map((link) => (
          <li key={link.label}>
            <NavLink to={link.to} onClick={() => setOpen(false)} end>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
