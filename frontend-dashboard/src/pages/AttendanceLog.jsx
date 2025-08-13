import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useTable } from 'react-table';
import { attendanceTableConfig } from '../tables/attendanceTableConfig';
import attendanceService from '../services/attendanceService';
import { exportToExcel } from '../exports/exportToExcel';

const AttendanceLog = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch attendance data on page load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const records = await attendanceService.getAllAttendance();
        setAttendance(records);
      } catch (err) {
        console.error('Error fetching attendance:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // React Table instance
  const tableInstance = useTable({
    columns: attendanceTableConfig,
    data: attendance,
  });

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = tableInstance;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Attendance Log" />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-700">Attendance Records</h2>
            <button
              onClick={() => exportToExcel(attendance, 'Attendance_Log')}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Export to Excel
            </button>
          </div>

          {/* Loading State */}
          {loading ? (
            <p className="text-gray-500">Loading attendance records...</p>
          ) : (
            <div className="overflow-x-auto bg-white rounded shadow">
              <table {...getTableProps()} className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  {headerGroups.map((headerGroup) => (
                    <tr {...headerGroup.getHeaderGroupProps()}>
                      {headerGroup.headers.map((column) => (
                        <th
                          {...column.getHeaderProps()}
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {column.render('Header')}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody {...getTableBodyProps()} className="bg-white divide-y divide-gray-200">
                  {rows.map((row) => {
                    prepareRow(row);
                    return (
                      <tr {...row.getRowProps()}>
                        {row.cells.map((cell) => (
                          <td
                            {...cell.getCellProps()}
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                          >
                            {cell.render('Cell')}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AttendanceLog;
