import { useState } from 'react'

export default function Onboarding(){
  const [form, setForm] = useState({ gender:'', interests:'', destination:'', style:'', safety:'' })
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-semibold">Onboarding</h2>
      <div className="grid gap-4">
        {['gender','interests','destination','style','safety'].map((k)=> (
          <input key={k} placeholder={k} value={(form as any)[k]} onChange={e=> setForm({...form, [k]: e.target.value})}
            className="px-4 py-3 rounded-2xl bg-transparent border border-black/10 dark:border-white/10"/>
        ))}
      </div>
      <button className="px-5 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">Save</button>
    </div>
  )
}
