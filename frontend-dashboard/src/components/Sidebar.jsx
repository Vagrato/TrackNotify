import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaClipboardList, FaIdCard, FaCogs, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <aside className="h-screen w-64 bg-gray-900 text-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 text-center border-b border-gray-700">
        <h1 className="text-xl font-bold">TRACKnNOTIFY</h1>
        <p className="text-sm text-gray-400">Admin Dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center p-2 rounded-md transition ${
              isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'
            }`
          }
        >
          <FaTachometerAlt className="mr-3" /> Dashboard
        </NavLink>

        <NavLink
          to="/attendance"
          className={({ isActive }) =>
            `flex items-center p-2 rounded-md transition ${
              isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'
            }`
          }
        >
          <FaClipboardList className="mr-3" /> Attendance Log
        </NavLink>

        <NavLink
          to="/uid-manager"
          className={({ isActive }) =>
            `flex items-center p-2 rounded-md transition ${
              isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'
            }`
          }
        >
          <FaIdCard className="mr-3" /> UID Manager
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center p-2 rounded-md transition ${
              isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'
            }`
          }
        >
          <FaCogs className="mr-3" /> Settings
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => alert('Logging out...')}
          className="flex items-center w-full p-2 rounded-md hover:bg-red-600 transition"
        >
          <FaSignOutAlt className="mr-3" /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
