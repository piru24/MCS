import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { FaCalendar, FaHourglassHalf, FaMapMarkerAlt, FaClipboard } from "react-icons/fa";

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/courses/${id}`);
        const data = await res.json();
        if (data.success) setCourse(data.course);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-500">Loading course...</div>;
  if (!course) return <div className="text-center py-20 text-red-500">Course not found.</div>;

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="max-w-7xl lg:mt-15 mx-auto py-6 sm:py-8 md:py-12 px-4 sm:px-6">
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 items-start lg:items-center">
          {/* Left: What is Course */}
          <div className="w-full mb-8 lg:mb-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 sm:mb-6 md:mb-8 lg:mb-13 text-blue-800 font-bell leading-tight">
              What is <span className="text-red-600">{course.title}</span>?
            </h2>
           
            <div className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
              {(() => {
                // Split by sentences
                const sentences = course.whatIsCourse
                  ?.split(/(?<=\.)\s+/) // split after ". "
                  .filter((s) => s.trim() !== "");

                // Decide how many sentences per paragraph (2–3)
                const chunkSize = Math.ceil(sentences.length / 3);

                // Group into 3 paras max
                const paragraphs = [];
                for (let i = 0; i < sentences.length; i += chunkSize) {
                  paragraphs.push(sentences.slice(i, i + chunkSize).join(" "));
                }

                return paragraphs.map((para, i) => <p key={i}>{para}</p>);
              })()}
            </div>
          </div>

          {/* Right: Image */}
          {course.imageUrl && (
            <div className="w-full flex justify-center lg:justify-end">
              <img
                src={course.imageUrl}
                alt={course.title}
                className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md xl:max-w-lg h-auto object-cover rounded-lg shadow-md"
              />
            </div>
          )}
        </div>
      </div>

      {/* Course Info + Career Opportunity */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 md:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-[0.6fr_1.0fr] gap-6 sm:gap-8">
          {/* Left: Course Info */}
          <div className="bg-white rounded-2xl shadow-md border-[5px] border-[#01249A33] backdrop-blur-sm p-4 sm:p-6 hover:shadow-lg transition">
            <h4 className="text-center font-bold text-blue-800 text-base sm:text-lg mb-4 sm:mb-6">
              Course Information
            </h4>
            <ul className="space-y-3 sm:space-y-4 text-gray-800">
              <li className="flex items-center gap-3">
                <span className="text-blue-800 text-lg sm:text-xl flex-shrink-0"><FaCalendar /></span>
                <span className="text-sm sm:text-base"><strong>Intake:</strong> {course.intake}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-800 text-lg sm:text-xl flex-shrink-0"><FaHourglassHalf /></span>
                <span className="text-sm sm:text-base"><strong>Duration:</strong> {course.duration}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-800 text-lg sm:text-xl flex-shrink-0"><FaMapMarkerAlt /></span>
                <span className="text-sm sm:text-base"><strong>Location:</strong> {course.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-800 text-lg sm:text-xl flex-shrink-0"><FaClipboard /></span>
                <span className="text-sm sm:text-base"><strong>Examination:</strong> {course.examination}</span>
              </li>
            </ul>
          </div>

          {/* Right: Career Opportunity */}
          <div className="bg-white rounded-2xl shadow-md border p-4 sm:p-6 hover:shadow-lg transition relative"
           style={{
             borderColor: "rgba(1,36,154,0.2)", // #01249A33
             borderWidth: "5px",
             boxShadow: "0 0 5px rgba(1,36,154,0.2)" // blur effect
           }}
          >
            <h4 className="text-center font-bold text-blue-800 text-base sm:text-lg mb-4 sm:mb-6">
              Career Opportunity
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 text-gray-800 text-sm sm:text-base">
              {course.careerOpportunity.split(",").map((role, i) => (
                <p key={i} className="mb-2 leading-relaxed">• {role.trim()}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course Fee Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h3 className="text-lg sm:text-xl font-bold text-blue-900 uppercase mb-4 sm:mb-6 text-center sm:text-left">
          Course Fee
        </h3>

        {/* Fee Info */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
            {course.courseFee}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-20 justify-center items-center">
          <button  onClick={() => window.location.href = '/contact'} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 sm:px-8 transition duration-300  min-w-[140px]">
           
            Contact Us
            
          </button>
          <button className="w-full sm:w-auto bg-blue-900 hover:bg-blue-950 text-white font-bold py-3 px-6 sm:px-8 transition duration-300  min-w-[140px]">
            Apply Now
          </button>
        </div>
      </div>

      {/* Footer Section */}
      <Footer />
    </>
  );
};

export default CourseDetailPage;