import { useEffect, useState } from "react";
import { getCourses, deleteCourse } from "../api/courseApi";
import { Link } from "react-router-dom";

const AdminCourseList = () => {
  const [courses, setCourses] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [newCourse, setNewCourse] = useState({
    name: "",
    intake: "",
    duration: "",
    imageUrl: "",
  });

  const loadCourses = async () => {
    const res = await getCourses();
    setCourses(res.data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this course?")) {
      await deleteCourse(id);
      loadCourses();
    }
  };

  const handleCreate = (e) => {
    e.preventDefault();
    // Here call your API to save course (postCourse)
    console.log("Creating Course:", newCourse);
    setShowForm(false);
    setNewCourse({ name: "", intake: "", duration: "", imageUrl: "" });
    loadCourses();
  };

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 p-6 shadow-md hidden md:block">
          <h2 className="text-xl font-bold mb-6 dark:text-white">Admin Panel</h2>
          <nav className="space-y-3">
            <Link to="/admin/courses" className="block text-gray-700 dark:text-gray-200 hover:text-blue-600">
              Courses
            </Link>
            <Link to="/admin/users" className="block text-gray-700 dark:text-gray-200 hover:text-blue-600">
              Users
            </Link>
            <Link to="/admin/reports" className="block text-gray-700 dark:text-gray-200 hover:text-blue-600">
              Reports
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
            >
              {showForm ? "Close Form" : "Create Course"}
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          {/* Form Section */}
          {showForm && (
            <form
              onSubmit={handleCreate}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6"
            >
              <h3 className="text-lg font-bold mb-4 dark:text-white">
                Add New Course
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Course Name"
                  className="p-2 border rounded dark:bg-gray-700 dark:text-white"
                  value={newCourse.name}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, name: e.target.value })
                  }
                  required
                />
                <input
                  type="text"
                  placeholder="Intake"
                  className="p-2 border rounded dark:bg-gray-700 dark:text-white"
                  value={newCourse.intake}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, intake: e.target.value })
                  }
                  required
                />
                <input
                  type="text"
                  placeholder="Duration"
                  className="p-2 border rounded dark:bg-gray-700 dark:text-white"
                  value={newCourse.duration}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, duration: e.target.value })
                  }
                  required
                />
                <input
                  type="text"
                  placeholder="Image URL"
                  className="p-2 border rounded dark:bg-gray-700 dark:text-white"
                  value={newCourse.imageUrl}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, imageUrl: e.target.value })
                  }
                  required
                />
              </div>
              <button
                type="submit"
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save Course
              </button>
            </form>
          )}

          {/* Courses Grid */}
          <h2 className="text-2xl font-bold mb-4 dark:text-white">
            Manage Courses
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="border rounded-lg p-4 shadow bg-white dark:bg-gray-800"
              >
                <img
                  src={course.imageUrl}
                  alt={course.name}
                  className="w-full h-40 object-cover rounded"
                />
                <h3 className="text-lg font-semibold mt-2 dark:text-white">
                  {course.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {course.intake} | {course.duration}
                </p>
                <div className="flex justify-between mt-4">
                  <Link
                    to={`/admin/courses/edit/${course._id}`}
                    className="text-blue-600 dark:text-blue-400"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="text-red-600 dark:text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminCourseList;
