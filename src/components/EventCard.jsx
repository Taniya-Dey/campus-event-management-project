
import { Link } from 'react-router-dom'

export default function EventCard({ event }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">

      <div className="text-5xl mb-4">
        {event.image}
      </div>

      <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
        {event.category}
      </span>

      <h2 className="text-xl font-bold mt-4 mb-3">
        {event.title}
      </h2>

      <p className="text-gray-600 text-sm mb-2">
        📅 {event.date}
      </p>

      <p className="text-gray-600 text-sm">
        📍 {event.location}
      </p>

      <Link
        to={`/events/${event.id}`}
        className="block text-center bg-indigo-600 text-white py-3 rounded-lg mt-5 hover:bg-indigo-800"
      >
        View Details
      </Link>

    </div>
  )
}
