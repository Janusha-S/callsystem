import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash } from 'react-icons/fa';



const AdminTrackingPage = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/admin/activity_logs');
        setLogs(res.data);
      } catch (err) {
        console.error("Failed to fetch logs", err);
      }
    };
    fetchLogs();
  }, []);

  const deleteLog = async (logId) => {
    if (!window.confirm('Are you sure you want to delete this log?')) return;
  
    try {
      await axios.delete(`http://localhost:5000/admin/delete_log/${logId}`);
      setLogs(logs.filter((log) => log.id !== logId)); // Update UI
    } catch (err) {
      console.error('Failed to delete log:', err);
      alert('Failed to delete log');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-red-600">Staff Activity Tracking</h2>
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Staff</th>
            <th className="border p-2">Action</th>
            <th className="border p-2">Table</th>
            <th className="border p-2">Record ID</th>
            <th className="border p-2">Details</th>
            <th className="border p-2">Time</th>
            <th className="border p-2">Delete</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={i} className="border-t">
              <td className="p-2 border">{log.staff_username}</td>
              <td className="p-2 border">{log.action}</td>
              <td className="p-2 border">{log.table_modified}</td>
              <td className="p-2 border">{log.record_id || '-'}</td>
              <td className="p-2 border">{log.details}</td>
              <td className="p-2 border">{new Date(log.timestamp).toLocaleString()}</td>

              <td>
          <FaTrash
            onClick={() => deleteLog(log.id)}
            style={{ cursor: 'pointer', color: 'red' }}
            title="Delete Log"
          />
        </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTrackingPage;
