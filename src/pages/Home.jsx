import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Eye,
  Book,
  Code,
  Activity,
  Puzzle,
  GraduationCap,
  Laptop,
  BarChart3,
  CheckCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react'

const Home = () => {
  const modules = [
    {
      id: 1,
      title: 'Foundations of Computer Vision',
      description: 'Image formation, camera models, geometric transformations, color spaces, and fundamental concepts',
      topics: ['Image Formation & Cameras', 'Geometric Transformations', 'Color Spaces & Perception', 'Image Histograms']
    },
    {
      id: 2,
      title: 'Image Processing',
      description: 'Filtering, convolution, edge detection, morphological operations, and frequency domain analysis',
      topics: ['Linear & Non-linear Filtering', 'Edge Detection', 'Morphological Operations', 'Fourier Analysis']
    },
    {
      id: 3,
      title: 'Feature Detection & Matching',
      description: 'Corner detection, feature descriptors, feature matching, and image alignment techniques',
      topics: ['Harris Corner Detection', 'SIFT & SURF', 'Feature Matching', 'Image Alignment & Stitching']
    },
    {
      id: 4,
      title: 'Deep Learning for CV',
      description: 'CNNs, architectures (ResNet, VGG, etc.), training techniques, transfer learning, and optimization',
      topics: ['Convolutional Neural Networks', 'Classic Architectures', 'Training & Optimization', 'Transfer Learning']
    },
    {
      id: 5,
      title: 'Object Detection & Recognition',
      description: 'R-CNN family, YOLO, SSD, RetinaNet, and modern detection architectures',
      topics: ['Two-Stage Detectors', 'Single-Shot Detectors', 'YOLO Family', 'Modern Architectures']
    },
    {
      id: 6,
      title: 'Image Segmentation',
      description: 'Semantic segmentation, instance segmentation, FCN, U-Net, Mask R-CNN, and panoptic segmentation',
      topics: ['Semantic Segmentation', 'Instance Segmentation', 'U-Net & FCN', 'Mask R-CNN']
    },
    {
      id: 7,
      title: '3D Vision & Geometry',
      description: 'Stereo vision, structure from motion, epipolar geometry, 3D reconstruction, and depth estimation',
      topics: ['Epipolar Geometry', 'Stereo Vision', 'Structure from Motion', 'Depth Estimation']
    },
    {
      id: 8,
      title: 'Motion & Tracking',
      description: 'Optical flow, tracking algorithms, video analysis, and action recognition',
      topics: ['Optical Flow', 'Object Tracking', 'Video Analysis', 'Action Recognition']
    },
    {
      id: 9,
      title: 'Advanced Topics',
      description: 'GANs, Vision Transformers, Self-Supervised Learning, Neural Radiance Fields, and latest research',
      topics: ['Vision Transformers', 'GANs for Vision', 'Self-Supervised Learning', 'NeRF & Novel View Synthesis']
    }
  ]

  const features = [
    {
      icon: GraduationCap,
      title: 'Rigorous Theory',
      description: 'Mathematical foundations, algorithms, and theoretical concepts explained in depth'
    },
    {
      icon: Laptop,
      title: 'Hands-On Practice',
      description: 'Python implementations, Jupyter notebooks, and real-world applications'
    },
    {
      icon: BarChart3,
      title: 'Visual Learning',
      description: 'Interactive visualizations to understand complex concepts intuitively'
    },
    {
      icon: CheckCircle,
      title: 'Test Your Knowledge',
      description: 'Exercises, quizzes, and projects to solidify your understanding'
    }
  ]

  const resources = [
    {
      icon: Book,
      title: 'Recommended Books',
      links: [
        { name: 'Computer Vision: Algorithms and Applications - Szeliski', url: 'https://szeliski.org/Book/' },
        { name: 'Deep Learning - Goodfellow, Bengio, Courville', url: 'http://www.deeplearningbook.org/' },
        { name: 'Multiple View Geometry - Hartley & Zisserman', url: 'https://www.robots.ox.ac.uk/~vgg/hzbook/' }
      ]
    },
    {
      icon: Activity,
      title: 'Online Courses',
      links: [
        { name: 'Coursera - CNNs (deeplearning.ai)', url: 'https://www.coursera.org/learn/convolutional-neural-networks' },
        { name: 'Stanford CS231n', url: 'https://cs231n.stanford.edu/' },
        { name: 'First Principles of Computer Vision', url: 'https://www.youtube.com/@firstprinciplesofcomputerv3258' }
      ]
    },
    {
      icon: Book,
      title: 'Research Papers',
      links: [
        { name: 'arXiv.org - Computer Vision Papers', url: 'https://arxiv.org/list/cs.CV/recent' },
        { name: 'Papers with Code - CV', url: 'https://paperswithcode.com/area/computer-vision' },
        { name: 'CVPR/ICCV Open Access', url: 'https://openaccess.thecvf.com/' }
      ]
    },
    {
      icon: Code,
      title: 'Libraries & Tools',
      links: [
        { name: 'OpenCV', url: 'https://opencv.org/' },
        { name: 'PyTorch & torchvision', url: 'https://pytorch.org/vision/stable/index.html' },
        { name: 'TensorFlow & Keras', url: 'https://www.tensorflow.org/' }
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Master Computer Vision
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              A Comprehensive, Rigorous Course from Fundamentals to State-of-the-Art
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-10">
              <div className="flex items-center space-x-2">
                <Book className="w-6 h-6 text-amber-400" />
                <span>Deep Theory</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-6 h-6 text-amber-400" />
                <span>Interactive Visualizations</span>
              </div>
              <div className="flex items-center space-x-2">
                <Code className="w-6 h-6 text-amber-400" />
                <span>Python Examples</span>
              </div>
              <div className="flex items-center space-x-2">
                <Puzzle className="w-6 h-6 text-amber-400" />
                <span>Exercises & Quizzes</span>
              </div>
            </div>

            <a
              href="#modules"
              className="inline-flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-center mb-6">About This Course</h2>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              This comprehensive course is designed for aspiring researchers and practitioners in Machine Learning,
              Deep Learning, and Computer Vision. It covers everything from mathematical foundations to cutting-edge
              deep learning architectures, with emphasis on both theory and practical applications.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <feature.icon className="w-12 h-12 text-primary-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Course Modules</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 border-l-4 border-primary-600"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold px-4 py-2 rounded-full text-sm">
                    Module {module.id.toString().padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3">{module.title}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>

                <ul className="space-y-2 mb-6">
                  {module.topics.map((topic, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-700">
                      <span className="text-primary-600 mr-2">▸</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/module/${module.id}`}
                  className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
                >
                  <span>Explore Module</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Additional Resources</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <resource.icon className="w-10 h-10 text-secondary-600 mb-4" />
                <h3 className="text-xl font-bold mb-4">{resource.title}</h3>
                <ul className="space-y-3">
                  {resource.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 text-sm flex items-start group"
                      >
                        <ExternalLink className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        <span>{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
