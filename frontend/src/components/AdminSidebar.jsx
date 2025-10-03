import { Moon, Sun } from "lucide-react";
import clsx from "clsx";

const AdminSidebar = ({ dark, setDark }) => {
  return (
    <aside
      className={clsx(
        "w-64 flex flex-col p-6",
        dark ? "bg-gray-800 text-white" : "bg-white text-gray-900 shadow"
      )}
    >
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <nav className="space-y-3">
        <a
          href="/admin-dashboard"
          className="block px-3 py-2 rounded hover:bg-blue-600 hover:text-white"
        >
          Dashboard
        </a>
        <a
          href="/manage-courses"
          className="block px-3 py-2 rounded hover:bg-blue-600 hover:text-white"
        >
          Manage Courses
        </a>
        <a
          href="/users"
          className="block px-3 py-2 rounded hover:bg-blue-600 hover:text-white"
        >
          Users
        </a>
      </nav>
      <div className="mt-auto pt-6 border-t">
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center gap-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
