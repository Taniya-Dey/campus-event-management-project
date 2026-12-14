
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import EventCard from '../components/EventCard'
import { getEvents } from '../utils/storage'

export default function Home() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    setEvents(getEvents().slice(0, 3))
  }, [])

  return (
    <div>

      <section className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white text-center py-24 px-5">

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Campus Event Management System
        </h1>

        <p className="text-lg mb-8">
          Discover Events, Register and Enjoy Your Campus Life!
        </p>

        <Link
          to="/events"
          className="bg-white text-indigo-700 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300"
        >
          Explore Events
        </Link>

      </section>

      <section className="max-w-7xl mx-auto px-5 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Upcoming Events
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}

        </div>

        <div className="text-center mt-10">
          <Link
            to="/events"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg"
          >
            View All Events
          </Link>
        </div>

      </section>

      <section className="bg-indigo-50 py-14 text-center px-5">
        <h2 className="text-3xl font-bold mb-4">
          Make Your College Life Memorable!
        </h2>
        <p className="text-gray-600">
          Participate in cultural, technical and sports events.
        </p>
      </section>

    </div>
  )
}
