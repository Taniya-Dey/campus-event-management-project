
import { Link, useParams } from 'react-router-dom'
import { getEvents } from '../utils/storage'

export default function EventDetails() {
  const { id } = useParams()

  const event = getEvents().find(
    item => item.id === Number(id)
  )

  if (!event) {
    return <h2 className="text-center p-16">Event Not Found!</h2>
  }

  return (
    <div className="max-w-3xl mx-auto p-8 my-12 bg-white rounded-2xl shadow-lg">

      <div className="text-7xl mb-6">{event.image}</div>

      <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full">
        {event.category}
      </span>

      <h1 className="text-3xl font-bold mt-6">
        {event.title}
      </h1>

      <p className="mt-5 text-gray-600">
        {event.description}
      </p>

      <div className="mt-6 space-y-3">
        <p>📅 Date: {event.date}</p>
        <p>📍 Location: {event.location}</p>
      </div>

      <Link
        to={`/register/${event.id}`}
        className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg mt-8"
      >
        Register Now
      </Link>

    </div>
  )
}
