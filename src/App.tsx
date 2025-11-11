import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Vehicles from "./pages/Vehicles";
import BookPage from "./pages/Book";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Login from "./pages/Login";
import BackgroundFX from "./components/BackgroundFX";

export default function App() {
  // ✅ Giả lập trạng thái đăng nhập
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  // ✅ Hàm đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
  };

  // ✅ Nếu chưa đăng nhập → chỉ cho vào /login
  if (!isLoggedIn) {
    return (
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />}
          />
          {/* Nếu cố vào trang khác thì chuyển hướng về /login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // ✅ Khi đã đăng nhập → hiển thị dashboard layout
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50">
  <BackgroundFX />
        {/* --- SIDEBAR CỐ ĐỊNH --- */}
  <Sidebar />

  {/* --- KHỐI BÊN PHẢI --- */}
  <div className="flex flex-col flex-1 md:ml-64">
          {/* HEADER CỐ ĐỊNH --- */}
          <Header onLogout={handleLogout} />

          {/* --- NỘI DUNG CHÍNH --- */}
          <main className="flex-1 p-8 mt-[64px] overflow-y-auto bg-gray-50 min-h-screen">
            <div className="mx-auto w-full max-w-7xl">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/users" element={<Users />} />
                <Route path="/vehicles" element={<Vehicles />} />
                <Route path="/books" element={<BookPage />} />
                {/* Nếu không khớp route nào → trở về trang chủ */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}