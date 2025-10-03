import React, { useEffect, useState } from "react";
import { FiUser, FiMail, FiMessageSquare, FiTrash2 } from "react-icons/fi";
import { useLogout } from "../hooks/useLogout";

import { Moon, Sun, LayoutDashboard, BookOpen, Users } from "lucide-react";

const AdminContact = () => {
  const logout = useLogout();
  const [darkMode, setDarkMode] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setContacts(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Delete a contact
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await fetch(`http://localhost:5000/api/contact/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setContacts(contacts.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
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
      <main className="flex-1 p-6 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">Manage Contact Messages</h1>

          {loading && <p>Loading messages...</p>}
          {!loading && contacts.length === 0 && <p>No messages found.</p>}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <div key={contact._id} className={`p-4 rounded-lg shadow-lg flex flex-col justify-between transition-transform hover:scale-105 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
                <div className="mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <FiUser className="text-blue-600" />
                    <span className="font-semibold">{contact.name}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <FiMail className="text-green-600" />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMessageSquare className="text-purple-600" />
                    <span className="italic">{contact.subject}</span>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${darkMode ? "text-gray-300" : "text-gray-600"} truncate`}>{contact.message}</p>
                <button
                  onClick={() => handleDelete(contact._id)}
                  className="self-end text-red-600 hover:text-red-800 transition-colors flex items-center gap-1"
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminContact;
