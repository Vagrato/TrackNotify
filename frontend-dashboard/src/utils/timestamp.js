/**
 * Format a timestamp into a human-readable date and time
 * @param {string|number|Date} ts - Timestamp (ISO string, Unix ms, or Date object)
 * @returns {string} - e.g., "2025-08-12 15:45:30"
 */
export const formatTimestamp = (ts) => {
  const date = ts instanceof Date ? ts : new Date(ts);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
};

/**
 * Get a relative time string (e.g., "5 minutes ago")
 * @param {string|number|Date} ts - Timestamp
 * @returns {string}
 */
export const timeAgo = (ts) => {
  const now = new Date();
  const past = ts instanceof Date ? ts : new Date(ts);
  const seconds = Math.floor((now - past) / 1000);

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
};
