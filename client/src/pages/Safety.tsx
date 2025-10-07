export default function Safety(){
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Safety Center</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl p-4 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 min-h-32">SOS Alert</div>
        <div className="rounded-2xl p-4 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 min-h-32">Live Location</div>
        <div className="rounded-2xl p-4 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 min-h-32">Emergency Contacts</div>
      </div>
    </div>
  )
}
