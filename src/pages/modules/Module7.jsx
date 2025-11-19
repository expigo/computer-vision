import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module7 = () => {
  const quizQuestions = [
    {
      question: 'What is epipolar geometry?',
      options: [
        'Geometry of 3D objects',
        'Relationship between two views of the same scene',
        'Shape of camera lens',
        'Depth estimation algorithm'
      ],
      correctAnswer: 1,
      explanation: 'Epipolar geometry describes the geometric relationship between two camera views of the same 3D scene, constraining where corresponding points can appear.'
    },
    {
      question: 'What does the fundamental matrix F represent?',
      options: [
        'Camera intrinsics',
        'Depth map',
        'Epipolar constraint between two views',
        'Rotation matrix'
      ],
      correctAnswer: 2,
      explanation: 'The fundamental matrix F encodes the epipolar constraint: for corresponding points x and x\', we have x\'ᵀFx = 0.'
    },
    {
      question: 'What is the main challenge in Structure from Motion (SfM)?',
      options: [
        'Too much computational power',
        'Simultaneously estimating camera poses and 3D structure',
        'Requires special hardware',
        'Only works indoors'
      ],
      correctAnswer: 1,
      explanation: 'SfM faces the chicken-and-egg problem: estimating camera poses requires 3D structure, but recovering structure requires camera poses. Bundle adjustment solves this jointly.'
    },
    {
      question: 'How does stereo vision estimate depth?',
      options: [
        'Using single camera',
        'Measuring disparity between corresponding points in two images',
        'Analyzing color',
        'Using laser rangefinder'
      ],
      correctAnswer: 1,
      explanation: 'Stereo vision computes depth from disparity (pixel offset) between corresponding points in left and right images. Depth is inversely proportional to disparity.'
    }
  ]

  const pythonCode = `import cv2
import numpy as np

# Stereo Depth Estimation
stereo = cv2.StereoBM_create(numDisparities=16*5, blockSize=15)

imgL = cv2.imread('left.png', 0)
imgR = cv2.imread('right.png', 0)

disparity = stereo.compute(imgL, imgR)
depth = (baseline * focal_length) / (disparity + 1e-6)

# Essential Matrix Estimation
E, mask = cv2.findEssentialMat(pts1, pts2, K, method=cv2.RANSAC)

# Recover camera pose from Essential matrix
_, R, t, mask = cv2.recoverPose(E, pts1, pts2, K)

# Triangulate 3D points
proj1 = K @ np.hstack((np.eye(3), np.zeros((3,1))))
proj2 = K @ np.hstack((R, t))
points_4d = cv2.triangulatePoints(proj1, proj2, pts1.T, pts2.T)
points_3d = points_4d[:3] / points_4d[3]

# Structure from Motion (simplified)
def simple_sfm(images, K):
    # 1. Extract and match features across all images
    # 2. Initialize with two views
    # 3. Incrementally add views
    # 4. Bundle adjustment to refine
    pass`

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
          <h2 className="text-3xl font-bold">3D Vision & Geometry</h2>
          <p className="text-xl text-primary-100 mt-2">
            Stereo vision, epipolar geometry, SfM, 3D reconstruction, and depth estimation
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            3D computer vision recovers three-dimensional structure from 2D images, enabling applications
            like autonomous navigation, AR/VR, and robotics.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Epipolar Geometry
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Key Concepts</h4>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Epipolar Plane:</strong> Plane containing 3D point and two camera centers</li>
              <li><strong>Epipolar Line:</strong> Intersection of epipolar plane with image</li>
              <li><strong>Epipole:</strong> Projection of one camera center onto the other image</li>
              <li><strong>Epipolar Constraint:</strong> Corresponding point must lie on epipolar line</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-bold text-lg mb-3">Fundamental Matrix</h4>
            <BlockMath math="x'^T F x = 0" />
            <p className="mt-3 text-gray-700">where x and x' are corresponding points in two images</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Stereo Vision
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <h4 className="font-bold text-lg mb-2">Depth from Disparity</h4>
            <BlockMath math="Z = \frac{f \cdot B}{d}" />
            <p className="mt-2">where Z=depth, f=focal length, B=baseline, d=disparity</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Structure from Motion
          </h2>

          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">1</div>
              <div>
                <h5 className="font-bold">Feature Extraction & Matching</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">2</div>
              <div>
                <h5 className="font-bold">Two-View Initialization</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">3</div>
              <div>
                <h5 className="font-bold">Incremental Reconstruction</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">4</div>
              <div>
                <h5 className="font-bold">Bundle Adjustment</h5>
              </div>
            </div>
          </div>

          <CodeBlock code={pythonCode} language="python" title="3d_vision.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 7 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://www.robots.ox.ac.uk/~vgg/hzbook/" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Multiple View Geometry (Hartley & Zisserman)
                </a>
              </li>
              <li>
                <a href="https://colmap.github.io/" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  COLMAP: Structure-from-Motion Library
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/6" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Segmentation</span>
          </Link>
          <Link to="/module/8" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: Motion & Tracking</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module7
