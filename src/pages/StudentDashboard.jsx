
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getEvents, getRegistrations } from '../utils/storage'

export default function StudentDashboard() {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])

  useEffect(() => {
    setEvents(getEvents())
    setRegistrations(getRegistrations())
  }, [])

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-2">
        Student Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Welcome to your campus event dashboard!
      </p>

      <div className="grid sm:grid-cols-2 gap-6">

        <div className="bg-indigo-600 text-white p-8 rounded-2xl shadow">
          <h2 className="text-xl">Total Events</h2>
          <p className="text-5xl font-bold mt-4">
            {events.length}
          </p>
        </div>

        <div className="bg-purple-600 text-white p-8 rounded-2xl shadow">
          <h2 className="text-xl">Total Registrations</h2>
          <p className="text-5xl font-bold mt-4">
            {registrations.length}
          </p>
        </div>

      </div>

      <div className="mt-10 bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-5">
          Quick Links
        </h2>

        <div className="flex flex-wrap gap-4">

          <Link
            to="/events"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
          >
            Explore Events
          </Link>

          <Link
            to="/my-registrations"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg"
          >
            My Registrations
          </Link>

        </div>
      </div>

    </div>
  )
}
