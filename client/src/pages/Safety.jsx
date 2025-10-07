import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Safety() {
  const [shared, setShared] = useState(false);

  function sos() {
    toast.error('SOS sent to emergency contact and TripLink support');
  }

  return (
    <div className="max-w-xl mx-auto glass p-6 rounded-2xl space-y-3">
      <h2 className="text-2xl font-semibold">Safety Center</h2>
      <button onClick={sos} className="px-4 py-2 rounded-xl bg-red-500 text-white">Send SOS</button>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={shared} onChange={(e)=>setShared(e.target.checked)} />
        <span>Share live location with trusted contacts</span>
      </div>
      <div>
        <label className="block text-sm opacity-70">Emergency Contact</label>
        <input className="w-full px-4 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70" placeholder="Name" />
        <input className="w-full px-4 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 mt-2" placeholder="Phone" />
      </div>
      <div className="text-sm opacity-70">Verified badges coming soon.</div>
    </div>
  );
}
