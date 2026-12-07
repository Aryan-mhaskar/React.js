
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-violet-400">
          MyWebsite
        </h1>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium hover:text-violet-400 transition ${
                isActive ? 'text-violet-400' : 'text-white'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-medium hover:text-violet-400 transition ${
                isActive ? 'text-violet-400' : 'text-white'
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `font-medium hover:text-violet-400 transition ${
                isActive ? 'text-violet-400' : 'text-white'
              }`
            }
          >
            Contact
          </NavLink>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
 