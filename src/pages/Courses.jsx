import { useState } from "react";
import { coursesData } from "../data/data";
import CourseCard from "../components/CourseCard";

export default function Courses({ isLoggedIn }) {
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;

  const lastIndex = currentPage * coursesPerPage;
  const firstIndex = lastIndex - coursesPerPage;
  const currentCourses = coursesData.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(coursesData.length / coursesPerPage);

  return (
    <div className="p-6 bg-[#EFE6D8] min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-[#5C4033]">Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {currentCourses.map((course) => (
          <CourseCard key={course.id} course={course} isLoggedIn={isLoggedIn} />
        ))}
      </div>

    
      <div className="flex justify-center space-x-3 mt-6">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === index + 1
                ? "bg-[#8B5E3C] text-white"
                : "bg-[#D8C9B6] text-[#5C4033] hover:bg-[#E2D4C2]"
            } transition`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}