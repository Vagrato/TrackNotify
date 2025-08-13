import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import NotificationPopup from './NotificationPopup';

const Header = ({ title }) => {
  // Example notification data (replace with API data later)
  const notifications = [
    { title: 'RFID scan detected', time: '2 mins ago' },
    { title: 'Fallback email sent', time: '10 mins ago' },
    { title: 'Telegram notification failed', time: '20 mins ago' }
  ];

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-200 flex justify-between items-center px-6 py-3">
      {/* Page Title */}
      <h2 className="text-lg font-semibold text-gray-700">{title}</h2>

      {/* Right Side */}
      <div className="flex items-center space-x-6">
        {/* Notifications */}
        <NotificationPopup notifications={notifications} />

        {/* User Menu */}
        <button
          className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-md"
          aria-label="User Menu"
        >
          <FaUserCircle className="text-gray-600 text-2xl" />
          <span className="text-gray-700 font-medium">Admin</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
