import { Bell, MessageSquare, LogOut } from "lucide-react";

interface HeaderProps {
  onLogout?: () => void;
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm border-b border-gray-100">
      {/* Ô tìm kiếm */}
      <div className="flex items-center w-72">
        <input
          type="text"
          placeholder="Search cars, contacts"
          className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Icon & Avatar */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-500 hover:text-indigo-600 transition">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 text-gray-500 hover:text-indigo-600 transition">
          <MessageSquare size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
            Tony
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-800">Đức Duy</span>
            <span className="text-xs text-gray-500">Admin</span>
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
