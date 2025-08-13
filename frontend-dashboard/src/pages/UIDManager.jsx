import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import uidService from '../services/uidService';

const UIDManager = () => {
  const [uids, setUIDs] = useState([]);
  const [newUID, setNewUID] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch all UIDs on mount
  useEffect(() => {
    const fetchUIDs = async () => {
      try {
        const data = await uidService.getUIDs();
        setUIDs(data);
      } catch (err) {
        console.error('Error fetching UIDs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUIDs();
  }, []);

  // Add UID
  const handleAddUID = async (e) => {
    e.preventDefault();
    if (!newUID.trim()) return;
    try {
      await uidService.addUID({ uid: newUID });
      setUIDs((prev) => [...prev, { uid: newUID }]);
      setNewUID('');
    } catch (err) {
      console.error('Error adding UID:', err);
    }
  };

  // Delete UID
  const handleDeleteUID = async (uid) => {
    if (!window.confirm(`Are you sure you want to delete UID: ${uid}?`)) return;
    try {
      await uidService.deleteUID(uid);
      setUIDs((prev) => prev.filter((u) => u.uid !== uid));
    } catch (err) {
      console.error('Error deleting UID:', err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="UID Manager" />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Manage UIDs</h2>

          {/* Add UID Form */}
          <form onSubmit={handleAddUID} className="flex gap-3 mb-6">
            <input
              type="text"
              value={newUID}
              onChange={(e) => setNewUID(e.target.value)}
              placeholder="Enter UID"
              className="px-4 py-2 border rounded w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Add UID
            </button>
          </form>

          {/* Loading State */}
          {loading ? (
            <p className="text-gray-500">Loading UIDs...</p>
          ) : uids.length === 0 ? (
            <p className="text-gray-500">No UIDs found.</p>
          ) : (
            <div className="overflow-x-auto bg-white rounded shadow">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      UID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {uids.map((u, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {u.uid}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleDeleteUID(u.uid)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default UIDManager;
