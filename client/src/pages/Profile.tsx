import { useParams } from 'react-router-dom'

export default function Profile(){
  const { id } = useParams()
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Profile {id}</h2>
      <div className="rounded-2xl p-4 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 min-h-40"/>
      <div className="flex gap-2">
        <button className="px-5 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">Send Request</button>
        <button className="px-5 py-3 rounded-2xl border border-black/10 dark:border-white/10">Chat</button>
      </div>
    </div>
  )
}
