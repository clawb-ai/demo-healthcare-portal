import { useState } from 'react'
const doctors = ['Dr. Emily Chen - Primary Care', 'Dr. James Wilson - Cardiology', 'Dr. Lisa Park - Dermatology', 'Dr. Michael Brown - Orthopedics']
const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM']
export default function Appointments() {
  const [doctor, setDoctor] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState(false)
  const handleBook = () => { if (doctor && date && time) setBooked(true) }
  if (booked) return (
    <div className="max-w-lg mx-auto mt-12 bg-gray-900 rounded-xl p-8 border border-gray-800 text-center">
      <span className="text-5xl">✅</span>
      <h2 className="text-2xl font-bold text-white mt-4">Appointment Booked!</h2>
      <p className="text-gray-400 mt-2">{doctor}</p>
      <p className="text-teal-400 font-medium mt-1">{date} at {time}</p>
      <p className="text-gray-500 text-sm mt-4">Confirmation sent to sarah.johnson@email.com</p>
      <button onClick={() => { setBooked(false); setDoctor(''); setDate(''); setTime('') }}
        className="mt-6 bg-teal-600 hover:bg-teal-500 text-white px-6 py-2 rounded-lg transition-colors">Book Another</button>
    </div>
  )
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-white">Book Appointment</h2>
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 space-y-5">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Select Provider</label>
          <select value={doctor} onChange={e => setDoctor(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500">
            <option value="">Choose a doctor...</option>
            {doctors.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Select Date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Select Time</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {timeSlots.map(t => (
              <button key={t} onClick={() => setTime(t)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${time === t ? 'bg-teal-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'}`}>{t}</button>
            ))}
          </div>
        </div>
        <button onClick={handleBook} disabled={!doctor || !date || !time}
          className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-lg transition-colors">
          Confirm Booking
        </button>
      </div>
    </div>
  )
}
