import React, { useState } from 'react';
import Header from './Header';
import Footer from './footer';
import { FaSearch } from 'react-icons/fa';

const allCourses = [
  {
    id: 1,
    title: 'CCNA/CCENT',
    subtitle: 'Cisco Certified Network Associate',
    description:
      ' A CCENT certification opens the doors to a career in networking. Having your CCENT means you have what it takes to manage a small, enterprise branch network. A CCENT is your first step toward CCNA certification and will help you stand out from the crowd in entry-level positions.',
    category: 'Network',
  },
  {
    id: 2,
    title: 'CCNP',
    subtitle: 'Cisco Certified Network Professional',
    description:
      'CCNP is for network engineers who aspire to plan, implement, verify and troubleshoot local and wide-area enterprise networks...',
    category: 'Network',
  },
  {
    id: 3,
    title: 'CCIE',
    subtitle: 'Cisco Certified Internetwork Expert',
    description:
      'CCIE is a series of technical certifications for those who design, build, implement, maintain and troubleshoot complex enterprise networking infrastructures...',
    category: 'Network',
  },
  {
    id: 4,
    title: 'Cyber Security Fundamentals',
    subtitle: 'Protecting Digital Infrastructure',
    description:
      'An introduction to the fundamentals of securing IT systems and networks.',
    category: 'Cyber',
  },
  {
    id: 5,
    title: 'IT Project Management',
    subtitle: 'Managing IT Teams & Timelines',
    description:
      'Covers agile and waterfall project management methods tailored for IT.',
    category: 'Information Technology',
  },
  {
    id: 6,
    title: 'Business Analytics',
    subtitle: 'Data-Driven Decisions',
    description:
      'Understand business metrics, KPIs, and how to interpret data for strategy.',
    category: 'Business',
  },
];

const categories = ['All', 'Information Technology', 'Business', 'Network', 'Cyber'];

function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = allCourses.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Header />

      {/* Section Title */}
      <div className="text-center mt-10 ">
        <h2 className="uppercase tracking-widest text-sm font-semibold font-bell">
          Explore Our
        </h2>
        <h1 className="text-4xl font-extrabold font-bell">Courses</h1>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-20 mt-8 boder-b-2 pb-4 shadow-md">
        <div className="flex flex-wrap gap-6 text-blue-900 font-bold text-base md:text-lg ">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`pb-1 border-b-4 transition-all ${
                activeCategory === category
                  ? 'border-red-500 text-blue-900'
                  : 'border-transparent text-blue-800 hover:text-red-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative mt-4 md:mt-0">
          <input
            type="text"
            placeholder="search course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 w-64 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <span className="absolute right-4 top-2.5 text-gray-400"><FaSearch /></span>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:pl-50 px-6 md:px-60 py-5  items-start justify-center">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 md:w-[270px] h-[374px] rounded-[16px] "
            >
              <h3 className="text-lg font-bold font-bell text-center">{course.title}</h3>
              <h4 className="text-sm font-semibold text-gray-600 text-center">{course.subtitle}</h4>
              <p className="text-sm text-gray-700 mt-4 text-center">{course.description}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">No courses found.</div>
        )}
      </div>



      <Footer />
    </>
  );
}

export default Courses;
