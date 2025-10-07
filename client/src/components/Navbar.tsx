import { Link, NavLink } from 'react-router-dom'
import { Moon, Sun, Plane, Menu } from 'lucide-react'
import { useThemeStore } from '../state/theme'
import { useState } from 'react'

export const Navbar = () => {
  const { theme, toggle } = useThemeStore()
  const [open, setOpen] = useState(false)

  const navItem = (
    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
      <NavLink to="/" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Home</NavLink>
      <NavLink to="/dashboard" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Dashboard</NavLink>
      <NavLink to="/requests" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Requests</NavLink>
      <NavLink to="/chat" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Chat</NavLink>
      <NavLink to="/ai-match" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>AI Match</NavLink>
      <NavLink to="/safety" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Safety</NavLink>
      <NavLink to="/admin" className={({isActive}) => `px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 ${isActive ? 'bg-black/5 dark:bg-white/5' : ''}`}>Admin</NavLink>
    </div>
  )

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 bg-white/80 dark:bg-slate-950/80 border-b border-black/5 dark:border-white/5">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <Plane className="size-5" /> TripLink
        </Link>
        <nav className="hidden md:block">
          {navItem}
        </nav>
        <div className="flex items-center gap-2">
          <button aria-label="Toggle theme" onClick={toggle} className="px-2 py-2 rounded-xl border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5">
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button className="md:hidden px-2 py-2" onClick={() => setOpen(v => !v)}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-3">
          {navItem}
        </div>
      )}
    </header>
  )
}
