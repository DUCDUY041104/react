import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  BookOpen,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { path: "/users", label: "Contacts", icon: <Users size={18} /> },
    { path: "/vehicles", label: "Vehicles", icon: <Car size={18} /> },
    { path: "/books", label: "Book", icon: <BookOpen size={18} /> },
  ];

  return (
    <aside
      className="hidden md:fixed md:top-0 md:left-0 md:h-screen md:w-64 md:flex bg-slate-900 text-white p-6 flex-col"
    >
      <div>
        <div className="mb-8 flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-md flex items-center justify-center text-white text-sm font-bold">
            DY
          </div>
          <div className="font-semibold text-base text-slate-100">Admin Panel</div>
        </div>

        <nav className="space-y-1">
          {navItems.map(({ path, label, icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`group relative flex items-center gap-3 px-3 py-2 rounded-md transition ${
                  isActive
                    ? "bg-white/10 text-white font-medium"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full transition ${
                    isActive ? "bg-indigo-400 opacity-100" : "opacity-0 group-hover:opacity-60 bg-slate-400"
                  }`}
                />
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
