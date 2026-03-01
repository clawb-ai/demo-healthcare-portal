import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
const data = [
  { date: 'Jan 1', systolic: 128, diastolic: 82, heartRate: 72 },
  { date: 'Jan 15', systolic: 125, diastolic: 80, heartRate: 70 },
  { date: 'Feb 1', systolic: 130, diastolic: 84, heartRate: 74 },
  { date: 'Feb 15', systolic: 122, diastolic: 78, heartRate: 68 },
  { date: 'Mar 1', systolic: 120, diastolic: 76, heartRate: 66 },
]
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  )
}
export default function Vitals() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Health Vitals</h2>
      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        <h3 className="text-lg font-semibold text-teal-400 mb-4">Blood Pressure (mmHg)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} domain={[60, 150]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="systolic" stroke="#14b8a6" strokeWidth={2} dot={{ fill: '#14b8a6' }} name="Systolic" />
            <Line type="monotone" dataKey="diastolic" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} name="Diastolic" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        <h3 className="text-lg font-semibold text-teal-400 mb-4">Heart Rate (bpm)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} domain={[50, 90]} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="heartRate" stroke="#f43f5e" strokeWidth={2} dot={{ fill: '#f43f5e' }} name="Heart Rate" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Latest BP</p>
          <p className="text-3xl font-bold text-teal-400 mt-1">120/76</p>
          <p className="text-green-400 text-xs mt-1">Normal</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Resting HR</p>
          <p className="text-3xl font-bold text-rose-400 mt-1">66 bpm</p>
          <p className="text-green-400 text-xs mt-1">Excellent</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Weight</p>
          <p className="text-3xl font-bold text-indigo-400 mt-1">154 lbs</p>
          <p className="text-green-400 text-xs mt-1">Healthy BMI</p>
        </div>
      </div>
    </div>
  )
}
