
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkStyle = ({ isActive }) =>
    `hover:text-yellow-300 transition ${
      isActive ? 'text-yellow-300 font-bold' : ''
    }`

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap justify-between items-center gap-4">

        <Link to="/" className="text-2xl font-bold">
          🎓 CampusEvents
        </Link>

        <div className="flex flex-wrap gap-5 text-sm">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/dashboard" className={linkStyle}>Dashboard</NavLink>
          <NavLink to="/events" className={linkStyle}>Events</NavLink>
          <NavLink to="/my-registrations" className={linkStyle}>My Registrations</NavLink>
          <NavLink to="/admin" className={linkStyle}>Admin</NavLink>
        </div>

      </div>
    </nav>
  )
}
