import axios from 'axios';
import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    async function load() {
      const s = await axios.get(`${API_BASE}/admin/stats`, { headers: { Authorization: `Bearer ${token}` } });
      const u = await axios.get(`${API_BASE}/admin/users`, { headers: { Authorization: `Bearer ${token}` } });
      setStats(s.data);
      setUsers(u.data);
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Admin Panel</h2>
      {stats && (
        <div className="glass p-4 rounded-2xl">Users: {stats.users} • Requests: {stats.requests}</div>
      )}
      <div className="glass p-4 rounded-2xl">
        <h3 className="font-semibold mb-2">Users</h3>
        <div className="space-y-1 text-sm">
          {users.map((u) => (
            <div key={u._id} className="flex justify-between">
              <div>{u.name} ({u.email})</div>
              <div className="opacity-70">{u.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
