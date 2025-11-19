import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Eye, Menu, X, Home, BookOpen, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/#modules', label: 'Modules', icon: BookOpen },
    { path: '/#about', label: 'About', icon: Info },
  ]

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Eye className="w-8 h-8 text-amber-400 group-hover:text-amber-300 transition-colors" />
            <span className="text-xl font-bold hidden sm:inline">
              Computer Vision Mastery
            </span>
            <span className="text-xl font-bold sm:hidden">CV Mastery</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <a
                key={path}
                href={path}
                className={`flex items-center space-x-1 font-medium transition-colors ${
                  isActive(path)
                    ? 'text-amber-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-800"
          >
            <div className="px-4 py-3 space-y-2">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <a
                  key={path}
                  href={path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-2 p-2 rounded-md transition-colors ${
                    isActive(path)
                      ? 'bg-gray-700 text-amber-400'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
