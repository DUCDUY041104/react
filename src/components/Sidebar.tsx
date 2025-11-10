import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  DollarSign,
  BarChart3,
  Calendar,
  ClipboardList,
  BookOpen,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { path: "/users", label: "Contacts", icon: <Users size={18} /> },
    { path: "/vehicles", label: "Vehicles", icon: <Car size={18} /> },
    { path: "/books", label: "Book", icon: <BookOpen size={18} /> },
    { path: "/rentals", label: "Rentals", icon: <ClipboardList size={18} /> },
    { path: "/payments", label: "Payments", icon: <DollarSign size={18} /> },
    { path: "/statistics", label: "Statistics", icon: <BarChart3 size={18} /> },
    { path: "/planner", label: "Planner", icon: <Calendar size={18} /> },
  ];

  return (
    <aside
      className="
        fixed top-0 left-0
        h-screen w-64
        bg-linear-to-b from-[#071031] to-[#0b1b35]
        text-white p-6 flex flex-col justify-between
      "
    >
      {/* Nội dung chính */}
      <div>
        {/* Logo */}
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
            Intern
          </div>
          <div className="font-semibold text-lg">Admin Panel</div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {navItems.map(({ path, label, icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white/10 text-white font-medium"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Hộp nâng cấp cố định */}
      <div className="bg-white/5 backdrop-blur-md rounded-lg p-4 shadow-lg">
        <div className="text-xs text-gray-300 mb-2">Upgrade your plan •</div>
        <button className="px-3 py-2 bg-white text-indigo-700 rounded-md font-medium w-full hover:bg-indigo-50 transition">
          Go Premium
        </button>
      </div>
    </aside>
  );
}
