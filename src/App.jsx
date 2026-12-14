
import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'

const Home = lazy(() => import('./pages/Home'))
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'))
const AllEvents = lazy(() => import('./pages/AllEvents'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Register = lazy(() => import('./pages/Register'))
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Suspense
        fallback={
          <div className="text-center py-20 text-xl font-bold">
            Loading Page...
          </div>
        }
      >

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/events"
            element={<AllEvents />}
          />

          <Route
            path="/events/:id"
            element={<EventDetails />}
          />

          <Route
            path="/register/:id"
            element={<Register />}
          />

          <Route
            path="/my-registrations"
            element={<MyRegistrations />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="*"
            element={
              <h1 className="text-center text-3xl py-20">
                404 - Page Not Found
              </h1>
            }
          />

        </Routes>

      </Suspense>

    </BrowserRouter>
  )
}

export default App
