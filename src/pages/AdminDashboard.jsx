
import { useState } from 'react'
import { getEvents, saveEvents } from '../utils/storage'

const emptyForm = {
  title: '',
  category: 'Cultural',
  date: '',
  location: '',
  description: '',
  image: '🎉'
}

export default function AdminDashboard() {
  const [events, setEvents] = useState(getEvents)
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    let updatedEvents

    if (editId !== null) {
      updatedEvents = events.map(event =>
        event.id === editId
          ? { ...event, ...form }
          : event
      )
    } else {
      updatedEvents = [
        ...events,
        {
          id: Date.now(),
          ...form
        }
      ]
    }

    setEvents(updatedEvents)
    saveEvents(updatedEvents)
    setForm(emptyForm)
    setEditId(null)

    alert(editId !== null ? 'Event Updated!' : 'Event Added!')
  }

  function handleEdit(event) {
    setEditId(event.id)

    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      location: event.location,
      description: event.description || '',
      image: event.image || '🎉'
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return
    }

    const updatedEvents = events.filter(
      event => event.id !== id
    )

    setEvents(updatedEvents)
    saveEvents(updatedEvents)

    if (editId === id) {
      setEditId(null)
      setForm(emptyForm)
    }

    alert('Event Deleted!')
  }

  function cancelEdit() {
    setEditId(null)
    setForm(emptyForm)
  }

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-8">

      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 md:p-8 rounded-2xl shadow mb-12 space-y-5"
      >

        <h2 className="text-2xl font-bold">
          {editId !== null ? 'Edit Event' : 'Add New Event'}
        </h2>

        <input
          required
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Event Title"
          className="border p-3 rounded-lg w-full"
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border p-3 rounded-lg w-full"
        >
          <option value="Cultural">Cultural</option>
          <option value="Technical">Technical</option>
          <option value="Sports">Sports</option>
        </select>

        <input
          required
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-3 rounded-lg w-full"
        />

        <input
          required
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Event Location"
          className="border p-3 rounded-lg w-full"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Event Description"
          className="border p-3 rounded-lg w-full min-h-24"
        />

        <div className="flex flex-wrap gap-3">

          <button
            type="submit"
            className="bg-indigo-600 text-white px-7 py-3 rounded-lg"
          >
            {editId !== null ? 'Update Event' : 'Add Event'}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="bg-gray-500 text-white px-7 py-3 rounded-lg"
            >
              Cancel
            </button>
          )}

        </div>

      </form>

      <h2 className="text-2xl font-bold mb-6">
        Manage Events ({events.length})
      </h2>

      {events.map(event => (

        <div
          key={event.id}
          className="bg-white p-5 rounded-xl shadow mb-4 flex flex-wrap justify-between items-center gap-4"
        >

          <div>
            <h3 className="text-xl font-bold">
              {event.image} {event.title}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {event.category} | {event.date}
            </p>

            <p className="text-gray-500 text-sm">
              {event.location}
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => handleEdit(event)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(event.id)}
              className="bg-red-600 text-white px-5 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>
  )
}
