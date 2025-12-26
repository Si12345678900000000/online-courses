import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { coursesData } from "../data/data";

function CourseDetailPage({ isLoggedIn }) {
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
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    localStorage.setItem("cart", JSON.stringify([...storedCart, course]));
    alert(`${course.title} added to cart!`);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-[#F5F1E6] rounded-3xl shadow-lg">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="mb-2 text-[#8B6E4E]">{course.fullDescription}</p>
      <p className="mb-1">Lessons: {course.lessonsCount}</p>
      <p className="mb-1">Level: {course.level}</p>
      <p className="mb-1 font-semibold">Price: ${course.price}</p>
      <button
        onClick={handleAddToCart}
        className="bg-[#C79C6F] text-white px-4 py-2 rounded hover:bg-[#A67C50] mt-4 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default CourseDetailPage;