import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const About = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-5">
        Dashboard
      </h1>

      <NavLink
        to="profile"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${isActive
            ? "bg-violet-600 text-white"
            : "text-gray-700 hover:bg-violet-100"
          }`
        }
      >
        Profile
      </NavLink>

      <NavLink
        to="settings"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${isActive
            ? "bg-violet-600 text-white"
            : "text-gray-700 hover:bg-violet-100"
          }`
        }
      >
        Settings
      </NavLink>

      <NavLink
        to="orders"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${isActive
            ? "bg-violet-600 text-white"
            : "text-gray-700 hover:bg-violet-100"
          }`
        }
      >
        Orders
      </NavLink>

      <div className="bg-gray-100 p-5 rounded-lg">
        <Outlet />
      </div>
    </div>
  )
}

export default About
