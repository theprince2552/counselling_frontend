import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "./Button";

const navLinkClass = ({ isActive }) =>
  `transition hover:text-sky-300 ${
    isActive ? "text-sky-300" : "text-slate-200"
  }`;

export const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071625]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        
        <Link to="/" className="flex items-center gap-3 font-semibold text-white">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-800 shadow-lg shadow-sky-500/20">
            <span className="text-lg">GS</span>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-200/80">
              Platform
            </p>
            <p className="text-base">GRAVITY SPACE COUNSELLING</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <a href="/#about" className="transition hover:text-sky-300">
            About
          </a>
          <a href="/#contact" className="transition hover:text-sky-300">
            Contact
          </a>

          {/* 👉 show dashboard only if logged in */}
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Button
                onClick={handleLogout}
               
                className="hidden sm:inline-flex"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                as={Link}
                to="/login"
               
                className="hidden sm:inline-flex"
              >
                Login
              </Button>
             
            </>
          )}
        </div>
      </div>
    </header>
  );
};