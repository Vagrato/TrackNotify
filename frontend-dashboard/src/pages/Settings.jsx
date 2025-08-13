import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import telegramService from '../services/telegramService';
import emailFallbackService from '../services/emailFallbackService';

const Settings = () => {
  const [telegramStatus, setTelegramStatus] = useState('');
  const [emailStatus, setEmailStatus] = useState('');

  const [emailForm, setEmailForm] = useState({
    to: '',
    subject: '',
    message: '',
  });

  // Test Telegram Notification
  const handleTestTelegram = async () => {
    setTelegramStatus('Testing Telegram...');
    try {
      const res = await telegramService.testTelegram();
      setTelegramStatus(res.message || 'Telegram test successful!');
    } catch (err) {
      console.error('Telegram test failed:', err);
      setTelegramStatus('Telegram test failed. Check backend logs.');
    }
  };

  // Test PHPMailer Fallback
  const handleTestEmail = async (e) => {
    e.preventDefault();
    setEmailStatus('Sending email...');
    try {
      await emailFallbackService.sendEmail(emailForm);
      setEmailStatus('Email sent successfully via PHPMailer!');
    } catch (err) {
      console.error('Email test failed:', err);
      setEmailStatus('Email test failed. Check backend logs.');
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Settings" />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-700">System Settings & Tests</h2>

          {/* Telegram Test */}
          <div className="bg-white rounded shadow p-6 space-y-4">
            <h3 className="text-lg font-medium text-gray-700">Test Telegram Notification</h3>
            <button
              onClick={handleTestTelegram}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Send Test Telegram
            </button>
            {telegramStatus && <p className="text-sm text-gray-600">{telegramStatus}</p>}
          </div>

          {/* Email Test */}
          <div className="bg-white rounded shadow p-6 space-y-4">
            <h3 className="text-lg font-medium text-gray-700">Test Email via PHPMailer</h3>
            <form onSubmit={handleTestEmail} className="space-y-4">
              <input
                type="email"
                value={emailForm.to}
                onChange={(e) => setEmailForm({ ...emailForm, to: e.target.value })}
                placeholder="Recipient Email"
                className="px-4 py-2 border rounded w-full"
                required
              />
              <input
                type="text"
                value={emailForm.subject}
                onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                placeholder="Subject"
                className="px-4 py-2 border rounded w-full"
                required
              />
              <textarea
                value={emailForm.message}
                onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                placeholder="Message"
                rows="4"
                className="px-4 py-2 border rounded w-full"
                required
              ></textarea>
              <button
                type="submit"
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Send Test Email
              </button>
            </form>
            {emailStatus && <p className="text-sm text-gray-600">{emailStatus}</p>}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
