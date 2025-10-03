import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./footer";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

const CoursesUserPage = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [tags, setTags] = useState([]); // all unique tags from backend
  const [activeTag, setActiveTag] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // fetch courses from backend
  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/courses");
      const data = await res.json();
      if (data.success) {
        setCourses(data.courses);
        setFilteredCourses(data.courses);

        // extract unique tags for filter buttons
        const allTags = [
          "All",
          ...new Set(data.courses.flatMap((course) => course.tags || [])),
        ];
        setTags(allTags);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // filter courses whenever searchTerm or activeTag changes
  useEffect(() => {
    let filtered = courses;

    if (activeTag !== "All") {
      filtered = filtered.filter((c) => c.tags?.includes(activeTag));
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [activeTag, searchTerm, courses]);

  return (
    <>
      <Header />

      {/* Section Title */}
      <div className="text-center mt-6 sm:mt-8 md:mt-10 px-4">
        <h2 className="uppercase tracking-widest text-xs sm:text-sm font-semibold font-bell">
          Explore Our
        </h2>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-bell">Courses</h1>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-12 lg:px-20 mt-6 sm:mt-8 pb-4 shadow-md">
        
        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 md:gap-6 text-blue-900 font-bold text-sm sm:text-base md:text-lg mb-4 md:mb-0">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`pb-1 border-b-4 transition-all whitespace-nowrap ${
                activeTag === tag
                  ? "border-red-500 text-blue-900"
                  : "border-transparent text-blue-800 hover:text-red-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="search course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 w-full sm:w-64 md:w-72 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <span className="absolute right-4 top-2.5 text-gray-400">
            <FaSearch />
          </span>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 sm:gap-6 md:gap-8 lg:gap-10 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-60 py-6 sm:py-8 items-start justify-center">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <a
              key={course._id}
              href={`/courses/${course._id}`}
              className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 w-full max-w-[300px] sm:max-w-none sm:w-full md:w-[230px] lg:w-[260px] lg:h-[320px] md:h-auto min- sm:min-h-[350px] md:min-h-[374px] mx-auto flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base sm:text-lg md:text-lg font-bold font-bell text-center mb-2">
                  {course.title}
                </h3>
                <h4 className="text-xs sm:text-sm font-semibold text-gray-600 text-center mb-3 sm:mb-4">
                  {course.certification || course.certification?.slice(0, 50)}
                </h4>
                <p className="text-xs sm:text-sm text-gray-700 text-center leading-relaxed">
                  {course.shortDescription}
                </p>
              </div>
            </a>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            <p className="text-base sm:text-lg">No courses found.</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default CoursesUserPage;