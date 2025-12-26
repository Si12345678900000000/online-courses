import { Link } from "react-router-dom";

export default function CourseCard({ course, isLoggedIn }) {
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
    <div className="border rounded-2xl p-4 shadow hover:shadow-lg transition bg-[#D8C9B6]">
      <h2 className="text-xl font-bold mb-2 text-[#5C4033]">{course.title}</h2>
      <p className="text-[#5C4033] mb-2">{course.shortDescription}</p>
      <p className="text-[#2F1F1F] font-semibold mb-4">Price: ${course.price}</p>
      <p className="text-[#5C4033] mb-4">Level: {course.level}</p>
      <div className="flex justify-between">
        <Link
          to={`/courses/${course.id}`}
          className="bg-[#8B5E3C] text-white px-4 py-2 rounded hover:bg-[#70452A] transition"
        >
          View Details
        </Link>
        <button
          onClick={handleAddToCart}
          className="bg-[#A36B4C] text-white px-4 py-2 rounded hover:bg-[#8B5E3C] transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}