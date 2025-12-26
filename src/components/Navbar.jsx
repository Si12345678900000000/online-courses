import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <nav className="bg-[#8B5E3C] text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex space-x-6 font-semibold text-lg">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <div>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-[#D8C9B6] text-[#5C4033] px-4 py-2 rounded hover:bg-[#E2D4C2] transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-[#D8C9B6] text-[#5C4033] px-4 py-2 rounded hover:bg-[#E2D4C2] transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}