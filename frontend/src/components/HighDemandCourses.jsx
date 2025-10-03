import React from 'react';

// ✅ Import images directly from assets
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';

const courseData = [
  {
    title: 'Ethical Hacker',
    image: image1,
  },
  {
    title: 'AI/ML',
    image: image2,
  },
  {
    title: 'CISCO',
    image: image3,
  },
];

const HighDemandCourses = () => {
  return (
    <div className="w-full bg-white py-10 mt-5">
      <h2 className="text-2xl md:text-2xl font-bold text-blue-900 text-left px-6 md:px-16 mb-6 uppercase tracking-wide">
        High Demand Courses
      </h2>

      <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 px-6 md:px-16 ">
        {courseData.map((course, index) => (
          <div
            key={index}
            className="bg-white rounded-b-[9px] shadow-md overflow-hidden "
            style={{ width: '328px', height: '280px' }}
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-[210px] object-cover"
            />
            <div className="text-center py-3">
              <p className="text-blue-900 font-bold text-lg">{course.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HighDemandCourses;
