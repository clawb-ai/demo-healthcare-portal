import { useState } from 'react'
const appointments = [
  { date: 'Mar 5, 2026', time: '10:00 AM', doctor: 'Dr. Emily Chen', type: 'Annual Physical', status: 'Confirmed' },
  { date: 'Mar 12, 2026', time: '2:30 PM', doctor: 'Dr. James Wilson', type: 'Cardiology Follow-up', status: 'Pending' },
  { date: 'Mar 20, 2026', time: '9:00 AM', doctor: 'Dr. Lisa Park', type: 'Dermatology', status: 'Confirmed' },
]
const labs = [
  { name: 'Complete Blood Count', date: 'Feb 25, 2026', status: 'Normal', color: 'text-green-400' },
  { name: 'Lipid Panel', date: 'Feb 25, 2026', status: 'Review', color: 'text-yellow-400' },
  { name: 'HbA1c', date: 'Feb 20, 2026', status: 'Normal', color: 'text-green-400' },
  { name: 'Thyroid Panel', date: 'Feb 15, 2026', status: 'Normal', color: 'text-green-400' },
]
const medications = [
  { name: 'Lisinopril 10mg', freq: 'Once daily', refills: 3 },
  { name: 'Metformin 500mg', freq: 'Twice daily', refills: 2 },
  { name: 'Atorvastatin 20mg', freq: 'Once daily (evening)', refills: 5 },
  { name: 'Vitamin D3 2000IU', freq: 'Once daily', refills: 6 },
]
export default function Dashboard() {
  const [refillReq, setRefillReq] = useState({})
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Patient Dashboard</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <h3 className="text-lg font-semibold text-teal-400 mb-4">📅 Upcoming Appointments</h3>
          <div className="space-y-3">
            {appointments.map((a, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium text-sm">{a.type}</p>
                  <p className="text-gray-400 text-xs">{a.doctor} • {a.date} at {a.time}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${a.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <h3 className="text-lg font-semibold text-teal-400 mb-4">🧪 Recent Lab Results</h3>
          <div className="space-y-3">
            {labs.map((l, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium text-sm">{l.name}</p>
                  <p className="text-gray-400 text-xs">{l.date}</p>
                </div>
                <span className={`text-sm font-medium ${l.color}`}>{l.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <h3 className="text-lg font-semibold text-teal-400 mb-4">💊 Medications</h3>
          <div className="space-y-3">
            {medications.map((m, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium text-sm">{m.name}</p>
                  <p className="text-gray-400 text-xs">{m.freq} • {m.refills} refills left</p>
                </div>
                <button onClick={() => setRefillReq(r => ({...r, [i]: true}))} disabled={refillReq[i]}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${refillReq[i] ? 'bg-green-500/20 text-green-400' : 'bg-teal-600 hover:bg-teal-500 text-white'}`}>
                  {refillReq[i] ? '✓ Requested' : 'Refill'}
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <h3 className="text-lg font-semibold text-teal-400 mb-4">🛡️ Insurance Information</h3>
          <div className="bg-gray-800 rounded-lg p-4 space-y-3">
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Provider</span><span className="text-white text-sm font-medium">Blue Cross Blue Shield</span></div>
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Plan</span><span className="text-white text-sm font-medium">PPO Gold</span></div>
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Member ID</span><span className="text-white text-sm font-medium">BCB-2026-884721</span></div>
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Group #</span><span className="text-white text-sm font-medium">GRP-50219</span></div>
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Copay</span><span className="text-white text-sm font-medium">$25 Primary / $50 Specialist</span></div>
            <div className="flex justify-between"><span className="text-gray-400 text-sm">Deductible</span><span className="text-white text-sm font-medium">$1,500 ($823 remaining)</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
