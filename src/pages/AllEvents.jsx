
import { useEffect, useState } from 'react'
import EventCard from '../components/EventCard'
import { getEvents } from '../utils/storage'

export default function AllEvents() {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    setEvents(getEvents())
  }, [])

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || event.category === category)
  )

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-bold mb-8">
        All Campus Events
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-10">

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border rounded-lg p-3 flex-1"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option value="All">All Categories</option>
          <option value="Cultural">Cultural</option>
          <option value="Technical">Technical</option>
          <option value="Sports">Sports</option>
        </select>

      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}

      </div>

      {filteredEvents.length === 0 && (
        <p className="text-center text-gray-500">
          No events found!
        </p>
      )}

    </div>
  )
}
