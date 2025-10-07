import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  async function submit(e) {
    e.preventDefault();
    try {
      const url = mode === 'login' ? '/auth/login' : '/auth/register';
      const { data } = await axios.post(`${API_BASE}${url}`, form);
      localStorage.setItem('token', data.token);
      toast.success('Welcome to TripLink!');
      navigate('/onboarding');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong');
    }
  }

  return (
    <div className="max-w-md mx-auto glass p-6 rounded-2xl">
      <div className="flex justify-between mb-4">
        <button className={`px-4 py-2 rounded-xl ${mode==='login'?'glass':''}`} onClick={() => setMode('login')}>Login</button>
        <button className={`px-4 py-2 rounded-xl ${mode==='register'?'glass':''}`} onClick={() => setMode('register')}>Sign Up</button>
      </div>
      <form onSubmit={submit} className="space-y-3">
        {mode === 'register' && (
          <input
            placeholder="Name"
            className="w-full px-4 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          placeholder="Email"
          type="email"
          className="w-full px-4 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Password"
          type="password"
          className="w-full px-4 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="w-full glass px-4 py-2 rounded-xl">{mode === 'login' ? 'Login' : 'Create account'}</button>
      </form>
      <div className="mt-3 text-center">
        <button className="underline opacity-80" onClick={() => setMode(mode==='login'?'register':'login')}>
          {mode==='login' ? 'No account? Sign up' : 'Have an account? Login'}
        </button>
      </div>
    </div>
  );
}
