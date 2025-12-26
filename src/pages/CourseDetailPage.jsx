import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { coursesData } from "../data/data";

export default function CourseDetailPage({ isLoggedIn }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const found = coursesData.find((c) => c.id === parseInt(id));
    if (!found) {
      navigate("/404");
    } else {
      setCourse(found);
    }
  }, [id, navigate]);

  if (!course) return null;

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
    <div className="p-6 max-w-4xl mx-auto bg-[#EFE6D8] rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-4 text-[#5C4033]">{course.title}</h1>
      <p className="mb-2 text-[#5C4033]">{course.fullDescription}</p>
      <p className="mb-1 text-[#5C4033]">Lessons: {course.lessonsCount}</p>
      <p className="mb-1 text-[#5C4033]">Level: {course.level}</p>
      <p className="mb-1 font-semibold text-[#2F1F1F]">Price: ${course.price}</p>
      <button
        onClick={handleAddToCart}
        className="bg-[#A36B4C] text-white px-4 py-2 rounded hover:bg-[#8B5E3C] mt-4"
      >
        Add to Cart
      </button>
    </div>
  );
}