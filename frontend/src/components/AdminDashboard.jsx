import { useState } from "react";
import { useLogout } from "../hooks/useLogout";
import { Moon, Sun, LayoutDashboard, BookOpen, Users } from "lucide-react";

const AdminDashboard = () => {
  const logout = useLogout();
  const [darkMode, setDarkMode] = useState(false);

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
      <main className="flex-1 p-8 transition-colors duration-300">
        <h1 className="text-3xl font-bold">Welcome, Admin 👋</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-300">
          Manage your platform here
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg">Total Courses</h2>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className="bg-gradient-to-r from-purple-600 to-purple-400 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg">Users</h2>
            <p className="text-3xl font-bold">58</p>
          </div>
          <div
            className={`p-6 rounded-xl shadow-lg ${
              darkMode ? "bg-gray-800" : "bg-white border border-gray-200"
            }`}
          >
            <h2 className="text-lg">Revenue</h2>
            <p className="text-3xl font-bold text-green-600">$2,450</p>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div
          className={`mt-10 p-6 rounded-xl shadow-lg ${
            darkMode ? "bg-gray-800" : "bg-white border border-gray-200"
          }`}
        >
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <ul className="space-y-3 text-sm">
            <li>✔️ New course <strong>“Web Development”</strong> added</li>
            <li>👤 User <strong>John Doe</strong> registered</li>
            <li>💰 Revenue updated: <strong>$350</strong></li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
