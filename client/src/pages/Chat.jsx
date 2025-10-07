import { useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';
const WS_BASE = import.meta.env.VITE_WS_BASE || 'http://localhost:4000';

export default function Chat() {
  const params = new URLSearchParams(window.location.search);
  const withUser = params.get('with');
  const [messages, setMessages] = useState([]);
  const [me, setMe] = useState(null);
  const [text, setText] = useState('');
  const [typingFrom, setTypingFrom] = useState(null);
  const socket = useMemo(() => io(WS_BASE, { withCredentials: true }), []);
  const endRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    async function load() {
      const meRes = await axios.get(`${API_BASE}/users/me`, { headers: { Authorization: `Bearer ${token}` } });
      setMe(meRes.data);
      const { data } = await axios.get(`${API_BASE}/chat?withUser=${withUser}`, { headers: { Authorization: `Bearer ${token}` } });
      setMessages(data);
      socket.emit('join', meRes.data._id);
    }
    if (withUser) load();
  }, [withUser, socket]);

  useEffect(() => {
    socket.on('message', (msg) => setMessages((m) => [...m, msg]));
    socket.on('typing', ({ fromUserId }) => {
      setTypingFrom(fromUserId);
      setTimeout(() => setTypingFrom(null), 1200);
    });
    return () => socket.disconnect();
  }, [socket]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function send() {
    const token = localStorage.getItem('token');
    const { data } = await axios.post(`${API_BASE}/chat`, { toUser: withUser, text }, { headers: { Authorization: `Bearer ${token}` } });
    setMessages((m) => [...m, data]);
    setText('');
  }

  function handleChange(e) {
    const value = e.target.value;
    setText(value);
    if (me?._id && withUser) {
      socket.emit('typing', { toUserId: withUser, fromUserId: me._id });
    }
  }

  return (
    <div className="glass p-4 rounded-2xl max-w-2xl mx-auto flex flex-col h-[70vh]">
      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map((m) => (
          <div key={m._id} className={`max-w-[70%] px-3 py-2 rounded-2xl ${m.fromUser === withUser ? 'bg-slate-200 dark:bg-slate-800' : 'glass ml-auto'}`}>
            <div className="text-sm">{m.text}</div>
            {m.mood && <div className="text-[10px] opacity-70">Mood: {m.mood}</div>}
            {m.isSos && <div className="text-[10px] text-red-500">SOS</div>}
          </div>
        ))}
        {typingFrom && typingFrom === withUser && (
          <div className="max-w-[70%] px-3 py-2 rounded-2xl bg-slate-200 dark:bg-slate-800 inline-block">
            <div className="text-xs opacity-70">Typing...</div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="mt-3 flex gap-2">
        <input value={text} onChange={handleChange} className="flex-1 px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70" placeholder="Type a message" />
        <button onClick={send} className="glass px-4 py-2 rounded-xl">Send</button>
      </div>
    </div>
  );
}
