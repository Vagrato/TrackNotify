import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Charts = ({ attendanceData = [], labels = [] }) => {
  // Line Chart Data
  const lineChartData = {
    labels,
    datasets: [
      {
        label: 'Daily Attendance',
        data: attendanceData,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.3,
        fill: true,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Attendance Trend' }
    }
  };

  // Bar Chart Data
  const barChartData = {
    labels,
    datasets: [
      {
        label: 'Scans per Day',
        data: attendanceData,
        backgroundColor: '#16a34a',
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Daily UID Scans' }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Line Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <Line data={lineChartData} options={lineChartOptions} />
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <Bar data={barChartData} options={barChartOptions} />
      </div>
    </div>
  );
};

export default Charts;
