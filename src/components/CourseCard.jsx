import { Link } from "react-router-dom";

function CourseCard({ course, isLoggedIn }) {
  const handleAddToCart = () => {
    if (!isLoggedIn) {
      alert("You must log in first!");
      return;
    }
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(course);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${course.title} added to cart!`);
  };

  return (
    <div className="border rounded-3xl p-6 shadow-sm bg-[#EFE6D0] hover:shadow-md hover:scale-105 transition">
      <h2 className="text-xl font-bold mb-2">{course.title}</h2>
      <p className="text-[#8B6E4E] mb-2">{course.shortDescription}</p>
      <p className="text-[#3E2F1C] font-semibold mb-4">Price: ${course.price}</p>
      <p className="text-[#8B6E4E] mb-4">Level: {course.level}</p>
      <div className="flex justify-between">
        <Link
          to={`/courses/${course.id}`}
          className="bg-[#C79C6F] text-white px-4 py-2 rounded hover:bg-[#A67C50] transition"
        >
          View Details
        </Link>
        <button
          onClick={handleAddToCart}
          className="bg-[#C79C6F] text-white px-4 py-2 rounded hover:bg-[#A67C50] transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default CourseCard;