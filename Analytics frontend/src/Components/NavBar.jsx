import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/sessions", label: "Sessions" },
  { to: "/regression", label: "Regression" },
  { to: "/methods", label: "Methods" },
  { to: "/report", label: "Report" },
];

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div>
          <div style={{ fontSize: "24px", fontWeight: 700 }}>Study Analytics Dashboard</div>
          <div className="muted" style={{ fontSize: "14px" }}>
            Numerical Mathematics Real-Time Analytics
          </div>
        </div>

        <nav className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-pill active" : "nav-pill"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}