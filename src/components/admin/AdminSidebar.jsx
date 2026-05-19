import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin/dashboard" },
  { label: "Students", to: "/admin/students" },
  { label: "Colleges", to: "/admin/colleges" },
  { label: "Counselling", to: "/admin/counselling" },
  { label: "Payments", to: "/admin/payments" },
  { label: "Messages", to: "/admin/messages" },
];

export const AdminSidebar = ({ open, onClose }) => {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 border-r border-white/10 bg-[#071625] p-5 shadow-2xl shadow-black/40 transition-transform duration-300 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.35em] text-sky-300">
              Admin
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Counselling Panel
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Student Counselling Platform
            </p>
          </div>

          <nav className="mt-6 flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-r from-sky-500/30 to-blue-600/30 text-sky-100"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};
