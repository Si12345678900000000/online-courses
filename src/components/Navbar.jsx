import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <nav className="bg-[#C79C6F] text-white p-4 flex justify-between items-center">
      <div className="flex space-x-4">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-[#A67C50] px-4 py-2 rounded hover:bg-[#8B5E3C] transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-[#A67C50] px-4 py-2 rounded hover:bg-[#8B5E3C] transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;