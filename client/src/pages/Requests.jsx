import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Requests() {
  const [sent, setSent] = useState([]);
  const [received, setReceived] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    async function run() {
      const { data } = await axios.get(`${API_BASE}/requests`, { headers: { Authorization: `Bearer ${token}` } });
      setSent(data.sent);
      setReceived(data.received);
    }
    run();
  }, []);

  async function update(id, status) {
    const token = localStorage.getItem('token');
    await axios.put(`${API_BASE}/requests/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } });
    setReceived((r) => r.map((x) => (x._id === id ? { ...x, status } : x)));
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="glass p-4 rounded-2xl">
        <h3 className="font-semibold mb-2">Received</h3>
        {received.map((r) => (
          <div key={r._id} className="flex justify-between items-center py-2">
            <div className="text-sm">{r.fromUser?.name}</div>
            <div className="flex gap-2">
              <button onClick={() => update(r._id, 'accepted')} className="px-3 py-1 rounded-xl glass">Accept</button>
              <button onClick={() => update(r._id, 'rejected')} className="px-3 py-1 rounded-xl border">Reject</button>
            </div>
          </div>
        ))}
      </div>
      <div className="glass p-4 rounded-2xl">
        <h3 className="font-semibold mb-2">Sent</h3>
        {sent.map((r) => (
          <div key={r._id} className="flex justify-between items-center py-2">
            <div className="text-sm">{r.toUser?.name}</div>
            <div className="text-xs opacity-70">{r.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
