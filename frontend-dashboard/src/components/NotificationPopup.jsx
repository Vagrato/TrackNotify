import React, { useEffect, useState } from 'react';

const NotificationPopup = ({ socketUrl, pollFallback }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    let ws;

    if (socketUrl) {
      // WebSocket connection for real-time updates
      ws = new WebSocket(socketUrl);

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'attendance_event') {
            addNotification(`${data.name || 'Unknown'} (${data.uid}) is ${data.status}`);
          }
        } catch (err) {
          console.error('WebSocket message parse error:', err);
        }
      };

      ws.onerror = (err) => {
        console.error('WebSocket error:', err);
      };
    } else if (pollFallback) {
      // Polling fallback every 10s
      const interval = setInterval(async () => {
        try {
          const newNotifs = await pollFallback();
          newNotifs.forEach((n) => {
            addNotification(`${n.name} (${n.uid}) is ${n.status}`);
          });
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 10000);

      return () => clearInterval(interval);
    }

    return () => {
      if (ws) ws.close();
    };
  }, [socketUrl, pollFallback]);

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message }]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className="bg-blue-500 text-white px-4 py-2 rounded shadow-lg animate-slideInRight"
        >
          {notif.message}
        </div>
      ))}
    </div>
  );
};

export default NotificationPopup;
