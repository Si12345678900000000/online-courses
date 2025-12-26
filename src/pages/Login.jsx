import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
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
    <div className="flex justify-center items-center min-h-screen bg-[#F5F1E6] p-6">
      <form
        onSubmit={handleLogin}
        className="bg-[#EFE6D0] p-8 rounded-3xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-[#3E2F1C]">Login</h1>

        <label className="block mb-2 font-semibold text-[#3E2F1C]">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <label className="block mb-2 font-semibold text-[#3E2F1C]">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-[#C79C6F] text-white py-2 rounded hover:bg-[#A67C50] transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;