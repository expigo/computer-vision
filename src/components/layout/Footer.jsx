import { Github, Twitter, Linkedin, BookOpen } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Computer Vision Mastery
            </h3>
            <p className="text-sm">
              A comprehensive, open educational resource for aspiring researchers
              and practitioners in Computer Vision, Machine Learning, and Deep Learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#modules" className="hover:text-amber-400 transition-colors">
                  All Modules
                </a>
              </li>
              <li>
                <a href="/#resources" className="hover:text-amber-400 transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/expigo/computer-vision"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="https://github.com/expigo/computer-vision"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="hover:text-amber-400 transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="hover:text-amber-400 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="hover:text-amber-400 transition-colors"
              >
                <BookOpen className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {currentYear} Computer Vision Mastery. Built with React and ❤️
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
