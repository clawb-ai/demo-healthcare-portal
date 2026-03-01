import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Appointments from './components/Appointments'
import Messages from './components/Messages'
import Vitals from './components/Vitals'

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [page, setPage] = useState('dashboard')

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'appointments', label: 'Appointments', icon: '📅' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'vitals', label: 'Vitals', icon: '❤️' },
  ]

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏥</span>
          <h1 className="text-xl font-bold text-teal-400">HealthHub Portal</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">Welcome, Sarah Johnson</span>
          <button onClick={() => setLoggedIn(false)} className="text-sm text-red-400 hover:text-red-300">Logout</button>
        </div>
      </header>

      <div className="flex">
        <nav className="w-16 md:w-56 bg-gray-900 min-h-[calc(100vh-57px)] border-r border-gray-800 p-2 md:p-4">
          {nav.map(n => (
            <button key={n.id} onClick={() => setPage(n.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-left transition-colors ${page === n.id ? 'bg-teal-500/20 text-teal-400' : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'}`}>
              <span>{n.icon}</span>
              <span className="hidden md:inline text-sm font-medium">{n.label}</span>
            </button>
          ))}
        </nav>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {page === 'dashboard' && <Dashboard />}
          {page === 'appointments' && <Appointments />}
          {page === 'messages' && <Messages />}
          {page === 'vitals' && <Vitals />}
        </main>
      </div>
    </div>
  )
}

export default App
