import { lazy } from 'react'

const Landing = lazy(() => import('./pages/Landing'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Requests = lazy(() => import('./pages/Requests'))
const Chat = lazy(() => import('./pages/Chat'))
const AiMatch = lazy(() => import('./pages/AiMatch'))
const Safety = lazy(() => import('./pages/Safety'))
const Admin = lazy(() => import('./pages/Admin'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const Auth = lazy(() => import('./pages/Auth'))
const Profile = lazy(() => import('./pages/Profile'))

export const routes = [
  { path: '/', Component: Landing },
  { path: '/auth', Component: Auth },
  { path: '/onboarding', Component: Onboarding },
  { path: '/dashboard', Component: Dashboard },
  { path: '/profile/:id', Component: Profile },
  { path: '/requests', Component: Requests },
  { path: '/chat', Component: Chat },
  { path: '/ai-match', Component: AiMatch },
  { path: '/safety', Component: Safety },
  { path: '/admin', Component: Admin },
]
