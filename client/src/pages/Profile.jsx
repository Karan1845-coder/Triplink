import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    async function run() {
      try {
        const { data } = await axios.get(`${API_BASE}/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        setUser(data);
      } catch (_) {}
    }
    run();
  }, [id]);

  async function sendRequest() {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE}/requests`, { toUser: id }, { headers: { Authorization: `Bearer ${token}` } });
      toast.success('Request sent');
    } catch (e) {
      toast.error('Failed to send');
    }
  }

  if (!user) return null;
  return (
    <div className="glass p-6 rounded-2xl max-w-2xl">
      <div className="text-2xl font-semibold">{user.name}</div>
      <div className="opacity-70">{user.bio}</div>
      <div className="mt-2 text-sm">{user.preferences?.destination} • {user.preferences?.travelStyle}</div>
      <div className="mt-4 flex gap-2">
        <button onClick={sendRequest} className="glass px-4 py-2 rounded-xl">Send Request</button>
      </div>
    </div>
  );
}
