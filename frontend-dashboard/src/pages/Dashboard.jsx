import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Charts from '../components/Charts';
import attendanceService from '../services/attendanceService';
import uidService from '../services/uidService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAttendance: 0,
    totalUIDs: 0,
    presentToday: 0,
    lateToday: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const attendanceRecords = await attendanceService.getAllAttendance();
        const uids = await uidService.getUIDs();

        // Total records
        const totalAttendance = attendanceRecords.length;
        const totalUIDs = uids.length;

        // Today's stats
        const today = new Date().toISOString().split('T')[0];
        const todayRecords = attendanceRecords.filter((rec) =>
          rec.timestamp.startsWith(today)
        );
        const presentToday = todayRecords.filter((rec) => rec.status === 'Present').length;
        const lateToday = todayRecords.filter((rec) => rec.status === 'Late').length;

        // Chart data: Count attendance per day (last 7 days)
        const dateMap = {};
        attendanceRecords.forEach((rec) => {
          const date = rec.timestamp.split('T')[0];
          dateMap[date] = (dateMap[date] || 0) + 1;
        });
        const last7Days = Object.keys(dateMap)
          .sort()
          .slice(-7)
          .map((date) => ({ date, count: dateMap[date] }));

        setStats({ totalAttendance, totalUIDs, presentToday, lateToday });
        setChartData(last7Days);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Dashboard" />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <p className="text-gray-500">Loading dashboard data...</p>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded shadow p-4 text-center">
                  <h3 className="text-gray-500 text-sm">Total Attendance</h3>
                  <p className="text-2xl font-bold">{stats.totalAttendance}</p>
                </div>
                <div className="bg-white rounded shadow p-4 text-center">
                  <h3 className="text-gray-500 text-sm">Registered UIDs</h3>
                  <p className="text-2xl font-bold">{stats.totalUIDs}</p>
                </div>
                <div className="bg-white rounded shadow p-4 text-center">
                  <h3 className="text-gray-500 text-sm">Present Today</h3>
                  <p className="text-2xl font-bold text-green-600">{stats.presentToday}</p>
                </div>
                <div className="bg-white rounded shadow p-4 text-center">
                  <h3 className="text-gray-500 text-sm">Late Today</h3>
                  <p className="text-2xl font-bold text-yellow-600">{stats.lateToday}</p>
                </div>
              </div>

              {/* Attendance Chart */}
              <div className="bg-white rounded shadow p-4">
                <h3 className="text-lg font-medium text-gray-700 mb-4">Attendance Trend (Last 7 Days)</h3>
                <Charts data={chartData} />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
