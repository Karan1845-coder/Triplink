import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Dashboard() {
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    async function run() {
      try {
        const { data } = await axios.get(`${API_BASE}/users/recommended`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRecs(data);
      } catch (_) {}
    }
    run();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Recommended Partners</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {recs.map((u) => (
          <div key={u._id} className="glass p-4 rounded-2xl">
            <div className="font-semibold">{u.name}</div>
            <div className="opacity-70 text-sm">{u.preferences?.destination} • {u.preferences?.travelStyle}</div>
            {u.matchScore != null && (
              <div className="mt-2 text-sm">Match: {(u.matchScore * 100).toFixed(0)}%</div>
            )}
            <div className="mt-3 flex gap-2">
              <Link to={`/profile/${u._id}`} className="px-3 py-2 rounded-xl border">View</Link>
              <Link to={`/chat?with=${u._id}`} className="px-3 py-2 rounded-xl glass">Chat</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
