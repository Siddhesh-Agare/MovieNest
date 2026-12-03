import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/movies/explore", label: "Explore" },
  { to: "/favourites", label: "Favourites" },
];

const Navbar = () => {
  return (
    <header className="border-b border-white/10 bg-[#0b0f19] text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8"
      >
        <NavLink
          to="/"
          end
          className="rounded text-xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
        >
          Movie<span className="text-red-400">Nest</span>
        </NavLink>

        <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${
                    isActive
                      ? "bg-red-500/15 text-red-300"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;