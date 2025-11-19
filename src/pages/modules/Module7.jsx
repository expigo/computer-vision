import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'

const Module7 = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Module 7</h1>
          </div>
          <h2 className="text-3xl font-bold">3D Vision \& Geometry</h2>
          <p className="text-xl text-primary-100 mt-2">
            Stereo, SfM, depth estimation, 3D reconstruction
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
          <h3 className="text-2xl font-bold mb-4 text-blue-900">Module Coming Soon</h3>
          <p className="text-gray-700 text-lg">
            This comprehensive module is currently under development and will include
            in-depth theory, interactive visualizations, Python code examples, exercises, and quizzes.
          </p>
        </div>

        <div className="flex justify-between items-center pt-8 mt-8 border-t-2 border-gray-200">
          <Link
            to="/module/6"
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous Module</span>
          </Link>
          <Link
            to="/module/8"
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            <span>Next Module</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module7
