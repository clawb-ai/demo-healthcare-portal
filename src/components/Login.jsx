import { useState } from 'react'
export default function Login({ onLogin }) {
  const [email, setEmail] = useState('sarah.johnson@email.com')
  const [password, setPassword] = useState('demo1234')
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-5xl">🏥</span>
          <h1 className="text-3xl font-bold text-teal-400 mt-4">HealthHub Portal</h1>
          <p className="text-gray-400 mt-2">Secure Patient Access</p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500" />
          </div>
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500" />
          </div>
          <button onClick={onLogin} className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold py-2.5 rounded-lg transition-colors">Sign In</button>
          <p className="text-center text-xs text-gray-500 mt-4">Demo credentials pre-filled</p>
        </div>
      </div>
    </div>
  )
}
