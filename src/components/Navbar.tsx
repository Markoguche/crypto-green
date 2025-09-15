import  { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const items = [
    { to: '/', label: 'Home' },
    { to: '/tokenomics', label: 'Tokenomics' },
    { to: '/impact', label: 'Our Impact' },
    { to: '/contact', label: 'Contact' }
  ]

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-green-600 font-bold text-xl flex items-center">
              <i data-feather="leaf" className="h-6 w-6 mr-2"></i> EcoChain
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {items.map(i => (
              <Link
                key={i.to}
                to={i.to}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  location.pathname === i.to
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-700 hover:text-green-600'
                }`}
              >
                {i.label}
              </Link>
            ))}
            <button className="ml-4 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-md text-sm font-medium hover:from-green-600 hover:to-emerald-700 transition duration-300">
              Launch App
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              className="text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              <i data-feather="menu"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {items.map(i => (
              <Link
                key={i.to}
                to={i.to}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === i.to
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-700 hover:text-green-600'
                }`}
              >
                {i.label}
              </Link>
            ))}
            <button className="w-full mt-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-md text-sm font-medium hover:from-green-600 hover:to-emerald-700 transition duration-300">
              Launch App
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
