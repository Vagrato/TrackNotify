import { formatTimestamp } from '../utils/timestamp';

export const attendanceTableConfig = [
  {
    Header: 'UID',
    accessor: 'uid', // maps to the UID field in your data
  },
  {
    Header: 'Name',
    accessor: 'name', // maps to the name field
  },
  {
    Header: 'Timestamp',
    accessor: 'timestamp', // maps to the timestamp field
    Cell: ({ value }) => formatTimestamp(value), // format nicely
  },
  {
    Header: 'Status',
    accessor: 'status', // e.g., 'Present', 'Late', 'Absent'
    Cell: ({ value }) => (
      <span
        className={`px-2 py-1 rounded text-white ${
          value === 'Present'
            ? 'bg-green-500'
            : value === 'Late'
            ? 'bg-yellow-500'
            : 'bg-red-500'
        }`}
      >
        {value}
      </span>
    ),
  },
];
