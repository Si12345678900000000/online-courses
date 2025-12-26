import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      alert("Logged in successfully!");
      navigate("/");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#EFE6D8] p-6">
      <form
        onSubmit={handleLogin}
        className="bg-[#E2D4C2] p-8 rounded-3xl shadow-md w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-[#2F1F1F]">
          Login
        </h1>

        <label className="block mb-2 font-semibold text-[#5C4033]">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded bg-[#F5EFE6]"
          required
        />

        <label className="block mb-2 font-semibold text-[#5C4033]">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border rounded bg-[#F5EFE6]"
          required
        />

        <button
          type="submit"
          className="w-full bg-[#8B5E3C] text-white py-2 rounded hover:bg-[#70452A] transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}