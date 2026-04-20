import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === "1234") {
      localStorage.setItem("admin", "true");
      navigate("/admin");
    } else {
      alert("รหัสผ่านผิด");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur w-80">
        
        <h2 className="text-xl mb-4 text-center">Admin Login</h2>

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-white/10"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 py-2 rounded-xl"
        >
          เข้าสู่ระบบ
        </button>

      </div>
    </div>
  );
}