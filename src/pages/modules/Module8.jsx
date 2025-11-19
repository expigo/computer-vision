import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module8 = () => {
  const quizQuestions = [
    {
      question: 'What does optical flow represent?',
      options: [
        'Camera movement',
        'Motion field of pixels between frames',
        'Object classification',
        'Depth information'
      ],
      correctAnswer: 1,
      explanation: 'Optical flow is the pattern of apparent motion of objects between consecutive frames, representing the displacement of each pixel.'
    },
    {
      question: 'What assumption does Lucas-Kanade optical flow make?',
      options: [
        'Large displacements',
        'Constant intensity and small motion',
        'No camera motion',
        'Single object in scene'
      ],
      correctAnswer: 1,
      explanation: 'Lucas-Kanade assumes brightness constancy and small motion between frames, making it suitable for local motion estimation.'
    },
    {
      question: 'What is the difference between detection and tracking?',
      options: [
        'No difference',
        'Detection finds objects in each frame; tracking follows objects over time',
        'Tracking is always faster',
        'Detection requires video'
      ],
      correctAnswer: 1,
      explanation: 'Detection identifies objects in individual frames independently. Tracking maintains object identity across frames by associating detections over time.'
    },
    {
      question: 'What does IoU-based tracking use for data association?',
      options: [
        'Color similarity',
        'Overlap between bounding boxes across frames',
        'Object size',
        'Background subtraction'
      ],
      correctAnswer: 1,
      explanation: 'IoU tracking associates detections across frames by computing Intersection over Union between bounding boxes, linking boxes with high overlap.'
    }
  ]

  const pythonCode = `import cv2
import numpy as np

# Lucas-Kanade Optical Flow
def lucas_kanade_optical_flow(prev_gray, next_gray):
    # Parameters for Lucas-Kanade
    lk_params = dict(
        winSize=(15, 15),
        maxLevel=2,
        criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 10, 0.03)
    )
    
    # Detect features to track
    feature_params = dict(maxCorners=100, qualityLevel=0.3, minDistance=7, blockSize=7)
    prev_pts = cv2.goodFeaturesToTrack(prev_gray, mask=None, **feature_params)
    
    # Calculate optical flow
    next_pts, status, error = cv2.calcOpticalFlowPyrLK(
        prev_gray, next_gray, prev_pts, None, **lk_params
    )
    
    # Select good points
    good_new = next_pts[status == 1]
    good_old = prev_pts[status == 1]
    
    return good_old, good_new

# Dense Optical Flow (Farneback)
def farneback_optical_flow(prev_gray, next_gray):
    flow = cv2.calcOpticalFlowFarneback(
        prev_gray, next_gray, None,
        pyr_scale=0.5, levels=3, winsize=15,
        iterations=3, poly_n=5, poly_sigma=1.2, flags=0
    )
    
    # Visualize flow
    hsv = np.zeros((prev_gray.shape[0], prev_gray.shape[1], 3), dtype=np.uint8)
    hsv[..., 1] = 255
    
    mag, ang = cv2.cartToPolar(flow[..., 0], flow[..., 1])
    hsv[..., 0] = ang * 180 / np.pi / 2
    hsv[..., 2] = cv2.normalize(mag, None, 0, 255, cv2.NORM_MINMAX)
    
    flow_rgb = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    return flow, flow_rgb

# Object Tracking with OpenCV Trackers
tracker = cv2.TrackerKCF_create()  # Or CSRT, MIL, etc.

# Initialize with first frame
bbox = cv2.selectROI(frame, False)
tracker.init(frame, bbox)

# Track in subsequent frames
while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    success, bbox = tracker.update(frame)
    
    if success:
        x, y, w, h = [int(v) for v in bbox]
        cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
    
    cv2.imshow('Tracking', frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

# Multi-Object Tracking (SORT Algorithm)
from sort import Sort

tracker = Sort()
detections = detector(frame)  # Get detections from YOLO, etc.

# Update tracker with detections
tracked_objects = tracker.update(detections)

for obj in tracked_objects:
    x1, y1, x2, y2, obj_id = obj
    cv2.rectangle(frame, (int(x1), int(y1)), (int(x2), int(y2)), (0, 255, 0), 2)
    cv2.putText(frame, f'ID: {int(obj_id)}', (int(x1), int(y1)-10),
                cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)`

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
            <h1 className="text-4xl font-bold">Module 8</h1>
          </div>
          <h2 className="text-3xl font-bold">Motion & Tracking</h2>
          <p className="text-xl text-primary-100 mt-2">
            Optical flow, object tracking, multi-object tracking, and video analysis
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Motion analysis and tracking enable understanding dynamic scenes, from autonomous vehicles
            tracking pedestrians to sports analytics following players.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Optical Flow
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Brightness Constancy Assumption</h4>
            <BlockMath math="I(x,y,t) = I(x+u, y+v, t+1)" />
            <p className="mt-3 text-gray-700">where (u, v) is the optical flow vector</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Lucas-Kanade</h4>
              <p className="text-sm">Sparse optical flow, assumes constant flow in local neighborhood</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Farneback</h4>
              <p className="text-sm">Dense optical flow, polynomial expansion approach</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Single Object Tracking
          </h2>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">KCF (Kernelized Correlation Filters)</h5>
              <p className="text-sm text-gray-700">Fast, uses circulant matrices for efficiency</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">CSRT (Discriminative Correlation Filter with Channel and Spatial Reliability)</h5>
              <p className="text-sm text-gray-700">More accurate, handles occlusions better</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">MOSSE (Minimum Output Sum of Squared Error)</h5>
              <p className="text-sm text-gray-700">Very fast, good for real-time applications</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Multi-Object Tracking
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded mb-6">
            <h4 className="font-bold text-lg mb-2">Tracking-by-Detection Pipeline</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>Detect objects in each frame</li>
              <li>Associate detections across frames</li>
              <li>Manage track lifecycle (creation, update, deletion)</li>
              <li>Handle occlusions and missed detections</li>
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">SORT</h4>
              <p className="text-sm">Simple Online Realtime Tracking using Kalman filter and Hungarian algorithm</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">DeepSORT</h4>
              <p className="text-sm">Adds appearance features with deep learning for better re-identification</p>
            </div>
          </div>

          <CodeBlock code={pythonCode} language="python" title="tracking.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 8 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://docs.opencv.org/4.x/d4/dee/tutorial_optical_flow.html" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  OpenCV Optical Flow Tutorial
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1602.00763" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  SORT: Simple Online and Realtime Tracking
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/7" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: 3D Vision</span>
          </Link>
          <Link to="/module/9" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: Advanced Topics</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module8
