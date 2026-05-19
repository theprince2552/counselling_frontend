import { useLocation } from "react-router-dom";
import { Button } from "../Button";
import { useAppContext } from "../../context/useAppContext";

const titleMap = {
  "/admin/dashboard": "Admin Dashboard",
  "/admin/students": "Students Management",
  "/admin/colleges": "Colleges Management",
  "/admin/counselling": "Counselling Management",
  "/admin/payments": "Payments Tracking",
  "/admin/messages": "Messaging System",
};

export const AdminTopbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const { adminUser, logoutAdmin } = useAppContext();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071625]/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-slate-100 transition hover:bg-white/15 md:hidden"
            aria-label="Open sidebar"
          >
            <span className="text-lg">≡</span>
          </button>
          <div>
            <h1 className="text-xl font-semibold text-white sm:text-2xl">
              {titleMap[location.pathname] || "Admin Panel"}
            </h1>
            <p className="text-sm text-slate-300">
              Manage students, counselling, and operations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 sm:block">
            Signed in as{" "}
            <span className="font-semibold text-white">{adminUser?.email}</span>
          </div>
          <Button variant="secondary" onClick={logoutAdmin}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};
