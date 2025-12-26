import { coursesData } from "../data/data";
import CourseCard from "../components/CourseCard";
import { useState } from "react";

function Courses({ isLoggedIn }) {
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;
  const lastIndex = currentPage * coursesPerPage;
  const firstIndex = lastIndex - coursesPerPage;
  const currentCourses = coursesData.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(coursesData.length / coursesPerPage);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            isLoggedIn={isLoggedIn}
          />
        ))}
      </div>

    
      <div className="flex justify-center mt-8 space-x-2">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === index + 1
                ? "bg-[#C79C6F] text-white"
                : "bg-[#EFE6D0] text-[#3E2F1C] hover:bg-[#C79C6F] hover:text-white transition"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Courses;