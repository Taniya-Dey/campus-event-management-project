
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getEvents,
  getRegistrations,
  saveRegistrations
} from '../utils/storage'

export default function Register() {
  const { id } = useParams()
  const navigate = useNavigate()

  const event = getEvents().find(
    item => item.id === Number(id)
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [roll, setRoll] = useState('')

  if (!event) {
    return <p className="text-center p-10">Event not found!</p>
  }

  function handleSubmit(e) {
    e.preventDefault()

    const registrations = getRegistrations()

    const alreadyRegistered = registrations.some(
      item =>
        item.eventId === event.id &&
        item.email.toLowerCase() === email.trim().toLowerCase()
    )

    if (alreadyRegistered) {
      alert('You are already registered for this event!')
      return
    }

    registrations.push({
      id: Date.now(),
      eventId: event.id,
      name,
      email: email.trim().toLowerCase(),
      roll
    })

    saveRegistrations(registrations)

    alert('Registration Successful!')

    navigate('/my-registrations')
  }

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-8 my-12">

      <h1 className="text-3xl font-bold mb-3">
        Student Registration
      </h1>

      <p className="text-indigo-600 mb-6">
        Event: {event.title}
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Student Name"
          className="w-full border p-3 rounded-lg"
        />

        <input
          required
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email Address"
          className="w-full border p-3 rounded-lg"
        />

        <input
          required
          value={roll}
          onChange={e => setRoll(e.target.value)}
          placeholder="Roll Number"
          className="w-full border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-800"
        >
          Submit Registration
        </button>

      </form>

    </div>
  )
}
