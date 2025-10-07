import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function Onboarding() {
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState({
    gender: '',
    interests: '',
    destination: '',
    travelStyle: '',
    safetyOptions: { verified: false, shareLocation: false, emergencyContact: { name: '', phone: '' } },
  });

  async function save() {
    try {
      const token = localStorage.getItem('token');
      const payload = {
        preferences: {
          ...prefs,
          interests: prefs.interests.split(',').map((s) => s.trim()).filter(Boolean),
        },
      };
      await axios.put(`${API_BASE}/users/me`, payload, { headers: { Authorization: `Bearer ${token}` } });
      toast.success('Preferences saved');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to save');
    }
  }

  return (
    <div className="max-w-2xl mx-auto glass p-6 rounded-2xl space-y-3">
      <h2 className="text-2xl font-semibold mb-2">Onboarding</h2>
      <input className="w-full px-4 py-2 rounded-xl" placeholder="Gender" value={prefs.gender} onChange={(e)=>setPrefs({...prefs, gender:e.target.value})} />
      <input className="w-full px-4 py-2 rounded-xl" placeholder="Interests (comma separated)" value={prefs.interests} onChange={(e)=>setPrefs({...prefs, interests:e.target.value})} />
      <input className="w-full px-4 py-2 rounded-xl" placeholder="Destination" value={prefs.destination} onChange={(e)=>setPrefs({...prefs, destination:e.target.value})} />
      <input className="w-full px-4 py-2 rounded-xl" placeholder="Travel Style (Backpacker, Luxury...)" value={prefs.travelStyle} onChange={(e)=>setPrefs({...prefs, travelStyle:e.target.value})} />
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2"><input type="checkbox" checked={prefs.safetyOptions.verified} onChange={(e)=>setPrefs({...prefs, safetyOptions:{...prefs.safetyOptions, verified:e.target.checked}})} /> Verified</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={prefs.safetyOptions.shareLocation} onChange={(e)=>setPrefs({...prefs, safetyOptions:{...prefs.safetyOptions, shareLocation:e.target.checked}})} /> Share Location</label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input className="px-4 py-2 rounded-xl" placeholder="Emergency Contact Name" value={prefs.safetyOptions.emergencyContact.name} onChange={(e)=>setPrefs({...prefs, safetyOptions:{...prefs.safetyOptions, emergencyContact:{...prefs.safetyOptions.emergencyContact, name:e.target.value}}})} />
        <input className="px-4 py-2 rounded-xl" placeholder="Emergency Contact Phone" value={prefs.safetyOptions.emergencyContact.phone} onChange={(e)=>setPrefs({...prefs, safetyOptions:{...prefs.safetyOptions, emergencyContact:{...prefs.safetyOptions.emergencyContact, phone:e.target.value}}})} />
      </div>
      <button className="glass px-4 py-2 rounded-xl" onClick={save}>Save</button>
    </div>
  );
}
