
const defaultEvents = [
  {
    id: 1,
    title: 'Annual Cultural Fest',
    category: 'Cultural',
    date: '2026-12-20',
    location: 'College Auditorium',
    description: 'Enjoy music, dance, singing and exciting cultural performances.',
    image: '🎭'
  },
  {
    id: 2,
    title: 'Coding Competition',
    category: 'Technical',
    date: '2026-12-22',
    location: 'Computer Lab',
    description: 'Show your programming skills and solve exciting coding challenges.',
    image: '💻'
  },
  {
    id: 3,
    title: 'Annual Sports Day',
    category: 'Sports',
    date: '2026-12-25',
    location: 'College Ground',
    description: 'Participate in different sports and outdoor activities.',
    image: '🏆'
  },
  {
    id: 4,
    title: 'Web Development Workshop',
    category: 'Technical',
    date: '2026-12-28',
    location: 'Seminar Hall',
    description: 'Learn modern web development technologies.',
    image: '🌐'
  },
  {
    id: 5,
    title: 'Dance Competition',
    category: 'Cultural',
    date: '2026-12-30',
    location: 'Main Hall',
    description: 'Participate in an exciting college dance competition.',
    image: '💃'
  }
]

export function getEvents() {
  const saved = localStorage.getItem('events')

  if (saved === null) {
    localStorage.setItem('events', JSON.stringify(defaultEvents))
    return defaultEvents
  }

  return JSON.parse(saved)
}

export function saveEvents(events) {
  localStorage.setItem('events', JSON.stringify(events))
}

export function getRegistrations() {
  return JSON.parse(
    localStorage.getItem('registrations') || '[]'
  )
}

export function saveRegistrations(registrations) {
  localStorage.setItem(
    'registrations',
    JSON.stringify(registrations)
  )
}
