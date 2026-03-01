import { useState } from 'react'
const conversations = [
  { id: 1, doctor: 'Dr. Emily Chen', specialty: 'Primary Care', unread: 2, messages: [
    { from: 'doctor', text: 'Hi Sarah, your lab results from Feb 25 look good overall. Your CBC is within normal range.', time: 'Feb 26, 10:15 AM' },
    { from: 'doctor', text: 'I did notice your LDL cholesterol is slightly elevated at 142. Let us discuss at your next visit. In the meantime, try to reduce saturated fat intake.', time: 'Feb 26, 10:16 AM' },
    { from: 'patient', text: 'Thank you Dr. Chen. Should I adjust my statin dosage?', time: 'Feb 26, 2:30 PM' },
    { from: 'doctor', text: 'Not yet - let us review at your March 5 appointment. Keep taking Atorvastatin 20mg as prescribed.', time: 'Feb 27, 9:00 AM' },
  ]},
  { id: 2, doctor: 'Dr. James Wilson', specialty: 'Cardiology', unread: 0, messages: [
    { from: 'doctor', text: 'Sarah, your latest ECG results are normal. Heart rhythm looks great.', time: 'Feb 20, 3:00 PM' },
    { from: 'patient', text: 'Great news! Should I continue the same exercise routine?', time: 'Feb 20, 5:45 PM' },
    { from: 'doctor', text: 'Yes, keep up the 30 minutes of moderate cardio 4-5 times per week. You are doing great!', time: 'Feb 21, 8:30 AM' },
  ]},
]
export default function Messages() {
  const [active, setActive] = useState(conversations[0])
  const [newMsg, setNewMsg] = useState('')
  const [msgs, setMsgs] = useState({})
  const getMessages = (conv) => [...conv.messages, ...(msgs[conv.id] || [])]
  const send = () => {
    if (!newMsg.trim()) return
    setMsgs(m => ({ ...m, [active.id]: [...(m[active.id] || []), { from: 'patient', text: newMsg, time: 'Just now' }] }))
    setNewMsg('')
  }
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Secure Messages</h2>
      <div className="bg-gray-900 rounded-xl border border-gray-800 flex h-[calc(100vh-200px)] min-h-[400px]">
        <div className="w-20 md:w-72 border-r border-gray-800 overflow-y-auto">
          {conversations.map(c => (
            <button key={c.id} onClick={() => setActive(c)}
              className={`w-full p-3 md:p-4 text-left border-b border-gray-800 transition-colors ${active.id === c.id ? 'bg-teal-500/10' : 'hover:bg-gray-800'}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {c.doctor.split(' ').slice(1).map(n => n[0]).join('')}
                </div>
                <div className="hidden md:block min-w-0">
                  <p className="text-white text-sm font-medium truncate">{c.doctor}</p>
                  <p className="text-gray-500 text-xs">{c.specialty}</p>
                </div>
                {c.unread > 0 && <span className="ml-auto bg-teal-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0">{c.unread}</span>}
              </div>
            </button>
          ))}
        </div>
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-800">
            <p className="text-white font-medium">{active.doctor}</p>
            <p className="text-gray-500 text-xs">{active.specialty}</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {getMessages(active).map((m, i) => (
              <div key={i} className={`flex ${m.from === 'patient' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-xl px-4 py-2.5 ${m.from === 'patient' ? 'bg-teal-600 text-white' : 'bg-gray-800 text-gray-200'}`}>
                  <p className="text-sm">{m.text}</p>
                  <p className={`text-xs mt-1 ${m.from === 'patient' ? 'text-teal-200' : 'text-gray-500'}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-800 flex gap-2">
            <input value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message..." className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500" />
            <button onClick={send} className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2.5 rounded-lg transition-colors text-sm font-medium">Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}
