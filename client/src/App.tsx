import { Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

import { useThemeStore } from './state/theme'
import { Navbar } from './components/Navbar'
import { routes } from './routes'

function App() {
  const theme = useThemeStore((s) => s.theme)
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  return (
    <BrowserRouter>
      <div className="theme-transition min-h-dvh bg-gradient-to-br from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <AnimatePresence mode="wait">
            <Suspense fallback={<div className="animate-pulse">Loading…</div>}>
              <Routes>
                {routes.map(({ path, Component }) => (
                  <Route
                    key={path}
                    path={path}
                    element={
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Component />
                      </motion.div>
                    }
                  />
                ))}
              </Routes>
            </Suspense>
          </AnimatePresence>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
