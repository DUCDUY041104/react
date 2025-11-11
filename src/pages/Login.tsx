import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Lock, Mail } from "lucide-react"

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    // Kiểm tra tạm (có thể thay bằng API sau)
    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("loggedIn", "true")
      onLoginSuccess()
      navigate("/")
    } else {
      alert("Sai tài khoản hoặc mật khẩu!")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden max-w-4xl w-full">
        {/* Form bên trái */}
        <div className="w-full md:w-1/2 p-6 md:p-10">
          <h1 className="text-purple-600 font-semibold mb-2">Finnger</h1>
          <h2 className="text-3xl font-bold mb-2">Holla, Welcome Back</h2>
          <p className="text-gray-500 mb-6">
            Hey, welcome back to your special place
          </p>

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Mail className="text-gray-400 w-5 h-5 mr-2" />
                <input
                  type="email"
                  placeholder="stanley@gmail.com"
                  className="w-full outline-none text-gray-700"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Lock className="text-gray-400 w-5 h-5 mr-2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full outline-none text-gray-700"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between items-center mb-6 text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2 accent-purple-600"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember me
              </label>
              <a href="#" className="text-purple-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-gray-600">
            Don’t have an account?{" "}
            <a href="#" className="text-purple-600 font-medium hover:underline">
              Sign Up
            </a>
          </p>
        </div>

        {/* Ảnh minh họa bên phải */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-purple-500 to-indigo-500 items-center justify-center overflow-hidden">
          <img
            src="/login-illustration.png/Screenshot 2025-10-20 110127.png"
            alt="Login Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
