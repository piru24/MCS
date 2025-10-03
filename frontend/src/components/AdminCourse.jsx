import React, { useEffect, useState } from 'react';
import { useLogout } from "../hooks/useLogout";
import { Moon, Sun, LayoutDashboard, BookOpen, Users } from "lucide-react";

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  whatIsCourse: '',
  courseFee: '',
  careerOpportunity: '',
  intake: '',
  duration: '',
  examination: '',
  location: '',
  certification: '',
  tags: '',
  image: null,
};

const AdminCourse = () => {
  const logout = useLogout();
  const [darkMode, setDarkMode] = useState(false);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const token = localStorage.getItem('token');

  const fetchCourses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/courses', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) setCourses(data.courses);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setForm((f) => ({ ...f, image: files[0] }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
  };

  const submitCourse = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'tags') {
          formData.append('tags', v);
        } else if (k === 'image') {
          if (v) formData.append('image', v);
        } else {
          formData.append(k, v);
        }
      });

      const url = editingId
        ? `http://localhost:5000/api/admin/courses/${editingId}`
        : 'http://localhost:5000/api/admin/courses';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        await fetchCourses();
        resetForm();
        alert('Course saved successfully!');
      } else {
        alert(data.message || 'Error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (course) => {
    setEditingId(course._id);
    setForm({
      title: course.title || '',
      shortDescription: course.shortDescription || '',
      whatIsCourse: course.whatIsCourse || '',
      courseFee: course.courseFee || '',
      careerOpportunity: course.careerOpportunity || '',
      intake: course.intake || '',
      duration: course.duration || '',
      examination: course.examination || '',
      location: course.location || '',
      certification: course.certification || '',
      tags: (course.tags || []).join(', '),
      image: null,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/courses/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) fetchCourses();
      else alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      {/* Sidebar */}
      <aside
        className={`w-64 flex flex-col transition-colors duration-300 ${
          darkMode ? "bg-gray-800" : "bg-[#01249A] text-white"
        }`}
      >
        <div className="p-6 flex items-center justify-between border-b border-white/20">
          <span className="text-2xl font-bold">Admin Panel</span>
            {/* Sidebar
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>  */}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a
            href="/admin"
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-white hover:text-[#01249A] transition"
          >
            <LayoutDashboard size={18} /> Dashboard
          </a>
          <a
            href="/adminfrom"
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-white hover:text-[#01249A] transition"
          >
            <BookOpen size={18} /> Manage Courses
          </a>
           <a
            href="/admincontact"
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-white hover:text-[#01249A] transition"
          >
            <BookOpen size={18} /> Manage Contacts
          </a>
          <a
            href="/"
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-white hover:text-[#01249A] transition"
          >
            <Users size={18} /> Users
          </a>
        </nav>

        <div className="p-4 border-t border-white/20">
          <button
            onClick={logout}
            className="w-full bg-[#D71F38] hover:bg-red-700 text-white py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 transition-colors duration-300 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header with Create Button */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">Course Management</h1>
              <p className={`text-sm sm:text-base ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                Add, edit, and manage all courses
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition shadow-lg flex items-center gap-2 text-sm sm:text-base"
            >
              <span className="text-xl">+</span> Create Course
            </button>
          </div>

          {/* Modal Form Overlay */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <div className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${darkMode ? "bg-gray-800" : "bg-white"}`}>
                {/* Form Header */}
                <div className="sticky top-0 z-10 flex justify-between items-center p-4 sm:p-6 border-b bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-t-xl">
                  <h2 className="text-lg sm:text-xl font-bold">
                    {editingId ? 'Edit Course' : 'Create New Course'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="p-2 hover:bg-white/20 rounded-full transition"
                    aria-label="Close form"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Form Content */}
                <div className="p-4 sm:p-6">
                  <form
                    onSubmit={submitCourse}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                    encType="multipart/form-data"
                  >
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                    Title *
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                    Short Description *
                  </label>
                  <input
                    name="shortDescription"
                    value={form.shortDescription}
                    onChange={handleChange}
                    required
                    className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  What is Course *
                </label>
                <textarea
                  name="whatIsCourse"
                  value={form.whatIsCourse}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                  rows={3}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Course Fee *
                </label>
                <input
                  name="courseFee"
                  value={form.courseFee}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Career Opportunity *
                </label>
                <textarea
                  name="careerOpportunity"
                  value={form.careerOpportunity}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                  rows={2}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Intake *
                </label>
                <input
                  name="intake"
                  value={form.intake}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Duration *
                </label>
                <input
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Examination *
                </label>
                <input
                  name="examination"
                  value={form.examination}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Location *
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Certification *
                </label>
                <input
                  name="certification"
                  value={form.certification}
                  onChange={handleChange}
                  required
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Tags (comma separated)
                </label>
                <input
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"
                  }`}
                  placeholder="Business Analytics, Data Science"
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Course Image
                </label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className={`w-full text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                />
              </div>

              <div className="col-span-1 md:col-span-2 flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 border-t">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 text-sm sm:text-base"
                >
                  {loading ? 'Processing...' : editingId ? 'Update Course' : 'Create Course'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className={`border px-6 py-2 sm:py-3 rounded-lg font-semibold transition text-sm sm:text-base ${
                    darkMode ? "border-gray-600 hover:bg-gray-700" : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  Cancel
                </button>
              </div>
            </form>
                </div>
              </div>
            </div>
          )}

          {/* Course List */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">All Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {courses.map((c) => (
                <div
                  key={c._id}
                  className={`rounded-lg shadow-lg p-4 flex flex-col relative transition-transform hover:scale-105 ${
                    darkMode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  {c.imageUrl && (
                    <img
                      src={c.imageUrl}
                      alt={c.title}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                  )}
                  <h3 className="font-bold text-base sm:text-lg mb-2">{c.title}</h3>
                  <p className={`text-xs sm:text-sm mb-4 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                    {c.shortDescription}
                  </p>
                  <div className="flex gap-2 mt-auto">
                    <button
                      onClick={() => startEdit(c)}
                      className="flex-1 text-xs sm:text-sm px-3 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCourse(c._id)}
                      className="flex-1 text-xs sm:text-sm px-3 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <div className={`col-span-full text-center py-10 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                  <p className="text-base sm:text-lg">No courses yet. Create your first course!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminCourse;