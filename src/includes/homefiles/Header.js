import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  return (
    <header className="flex flex-none flex-col items-center justify-between gap-3 border-b border-slate-200 bg-white px-8 py-4 text-slate-900 shadow-sm sm:flex-row">
      <h1 className="text-xl font-bold">My React App</h1>

      <nav>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `ml-6 border-b-2 pb-1 transition-colors hover:text-slate-900 ${
                isActive
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-600"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;