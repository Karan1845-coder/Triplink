export default function Auth(){
  return (
    <div className="max-w-md mx-auto text-center space-y-4">
      <h2 className="text-2xl font-semibold">Welcome to TripLink</h2>
      <button className="w-full px-5 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">Continue with Email</button>
      <button className="w-full px-5 py-3 rounded-2xl border border-black/10 dark:border-white/10">Continue with Google</button>
    </div>
  )
}
