import { Bell, MessageSquare, LogOut } from "lucide-react";

interface HeaderProps {
  onLogout?: () => void;
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-indigo-600 shadow-sm border-b border-indigo-700 text-white">
      {/* Ô tìm kiếm */}
      <div className="flex items-center w-72">
        <input
          type="text"
          placeholder="Search cars, contacts"
          className="w-full px-3 py-2 bg-indigo-500/10 rounded-md text-sm placeholder:text-indigo-200 text-white focus:outline-none focus:ring-2 focus:ring-indigo-300 border border-transparent"
        />
      </div>

      {/* Icon & Avatar */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-white hover:text-indigo-200 transition">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 text-white hover:text-indigo-200 transition">
          <MessageSquare size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-indigo-700 text-sm font-semibold">
            D
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Đức Duy</span>
            <span className="text-xs text-indigo-200">Admin</span>
          </div>
        </div>
        {/* Đăng xuất */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="ml-4 flex items-center gap-1 text-red-500 hover:text-red-600 text-sm font-medium transition"
          >
            <LogOut size={18} />
            <span>Đăng xuất</span>
          </button>
        )}
        
      </div>
    </header>
  );
}
