import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5F1E6] p-6">
      <h1 className="text-6xl font-bold text-[#C79C6F] mb-4">404</h1>
      <p className="text-xl text-[#8B6E4E] mb-6">Oops! Page not found.</p>
      <button
        onClick={() => navigate("/")}
        className="bg-[#C79C6F] text-white px-6 py-3 rounded-lg hover:bg-[#A67C50] transition"
      >
        Go to Home
      </button>
    </div>
  );
}

export default NotFound;