import React from "react";
import { NavLink } from "react-router-dom";

const sections = [
  {
    heading: "Dashboard",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="w-full flex-none border-b border-slate-800 bg-slate-900 p-6 md:w-56 md:border-b-0 md:border-r">
      {sections.map((section) => (
        <div key={section.heading} className="mb-6 last:mb-0">
          <h3 className="mb-3 text-sm font-semibold text-slate-400">
            {section.heading}
          </h3>

          <nav className="flex flex-col gap-1">
            {section.links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;
