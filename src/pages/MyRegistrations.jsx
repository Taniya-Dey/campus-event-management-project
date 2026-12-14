
import { useState } from 'react'
import { getEvents, getRegistrations } from '../utils/storage'

export default function MyRegistrations() {
  const [email, setEmail] = useState('')

  const registrations = getRegistrations()
  const events = getEvents()

  const myRegistrations = registrations.filter(
    item => item.email === email.trim().toLowerCase()
  )

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        My Registrations
      </h1>

      <input
        type="email"
        placeholder="Enter your registered email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border rounded-lg p-3 w-full mb-8"
      />

      {email && myRegistrations.length === 0 && (
        <p className="text-gray-500">
          No registrations found for this email.
        </p>
      )}

      {myRegistrations.map(reg => {
        const event = events.find(
          item => item.id === reg.eventId
        )

        return (
          <div
            key={reg.id}
            className="bg-white p-6 shadow rounded-xl mb-5"
          >
            <h2 className="text-xl font-bold">
              {event?.title || 'Event no longer available'}
            </h2>

            <p className="mt-2">Student: {reg.name}</p>
            <p>Email: {reg.email}</p>
            <p>Roll Number: {reg.roll}</p>
            <p>Registration ID: {reg.id}</p>

            <span className="inline-block mt-4 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
              Registered
            </span>
          </div>
        )
      })}

    </div>
  )
}
