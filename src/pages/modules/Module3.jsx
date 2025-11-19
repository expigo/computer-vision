import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import HarrisCornerViz from '../../components/visualizations/HarrisCornerViz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module3 = () => {
  const quizQuestions = [
    {
      question: 'What property makes SIFT features scale-invariant?',
      options: [
        'Color normalization',
        'Gaussian pyramid and DoG',
        'Edge detection',
        'Histogram equalization'
      ],
      correctAnswer: 1,
      explanation: 'SIFT uses a Gaussian pyramid and Difference of Gaussians (DoG) to detect keypoints at multiple scales, making it scale-invariant.'
    },
    {
      question: 'What does RANSAC stand for?',
      options: [
        'Random Sample Consensus',
        'Robust Analysis of Sample Candidates',
        'Recursive Algorithm for Neighbor Search and Classification',
        'Rotation and Scale Normalized Alignment Criterion'
      ],
      correctAnswer: 0,
      explanation: 'RANSAC stands for Random Sample Consensus, a robust estimation method that fits models in the presence of outliers.'
    },
    {
      question: 'What does a homography matrix represent?',
      options: [
        'Rotation only',
        'Translation only',
        'Perspective transformation between two planes',
        'Affine transformation only'
      ],
      correctAnswer: 2,
      explanation: 'A homography represents a perspective transformation that maps points from one plane to another, including rotation, translation, scale, and perspective distortion.'
    },
    {
      question: 'Why is the Harris corner detector rotation-invariant?',
      options: [
        'It uses circular windows',
        'It normalizes orientation',
        'Corners remain corners under rotation',
        'It uses polar coordinates'
      ],
      correctAnswer: 2,
      explanation: 'Corners are geometric features that remain corners regardless of image rotation, making the Harris detector naturally rotation-invariant.'
    }
  ]

  const pythonCode = `import cv2
import numpy as np

# Harris Corner Detection
def harris_detection(image):
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY).astype(np.float32)
    corners = cv2.cornerHarris(gray, blockSize=2, ksize=3, k=0.04)
    image[corners > 0.01 * corners.max()] = [0, 0, 255]
    return image

# SIFT Feature Detection and Matching
sift = cv2.SIFT_create()
img1, img2 = cv2.imread('img1.jpg', 0), cv2.imread('img2.jpg', 0)
kp1, des1 = sift.detectAndCompute(img1, None)
kp2, des2 = sift.detectAndCompute(img2, None)

# Feature Matching with RANSAC
bf = cv2.BFMatcher()
matches = bf.knnMatch(des1, des2, k=2)
good = [m for m, n in matches if m.distance < 0.75 * n.distance]

src_pts = np.float32([kp1[m.queryIdx].pt for m in good]).reshape(-1, 1, 2)
dst_pts = np.float32([kp2[m.trainIdx].pt for m in good]).reshape(-1, 1, 2)

H, mask = cv2.findHomography(src_pts, dst_pts, cv2.RANSAC, 5.0)
print(f"Inliers: {mask.sum()}/{len(good)}")`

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
            <h1 className="text-4xl font-bold">Module 3</h1>
          </div>
          <h2 className="text-3xl font-bold">Feature Detection & Matching</h2>
          <p className="text-xl text-primary-100 mt-2">
            Keypoint detection, descriptors, matching, RANSAC, and panorama stitching
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Feature detection finds distinctive keypoints in images that can be reliably matched across
            different views. These features enable panoramas, 3D reconstruction, object recognition, and tracking.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Harris Corner Detection
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Structure Tensor</h4>
            <BlockMath math="M = \sum_{x,y} w(x,y) \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix}" />
            <p className="text-gray-700 mt-4">Corner response:</p>
            <BlockMath math="R = \det(M) - k \cdot \text{trace}(M)^2" />
          </div>

          <HarrisCornerViz />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. SIFT Features
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2">SIFT Pipeline</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>Scale-space extrema detection using DoG</li>
              <li>Keypoint localization and filtering</li>
              <li>Orientation assignment for rotation invariance</li>
              <li>128-dimensional descriptor from gradient histograms</li>
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">Invariances</h5>
              <ul className="text-sm space-y-1">
                <li>✓ Scale invariant</li>
                <li>✓ Rotation invariant</li>
                <li>✓ Partially illumination invariant</li>
                <li>✓ Robust to viewpoint changes</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">Alternatives</h5>
              <ul className="text-sm space-y-1">
                <li><strong>SURF:</strong> Faster, uses Haar wavelets</li>
                <li><strong>ORB:</strong> Binary, very fast</li>
                <li><strong>AKAZE:</strong> Non-linear scale space</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. RANSAC for Robust Estimation
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Algorithm</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>Sample minimum points (e.g., 4 for homography)</li>
              <li>Fit model to sample</li>
              <li>Count inliers (points within threshold)</li>
              <li>Repeat N iterations, keep best model</li>
              <li>Refine using all inliers</li>
            </ol>
            <div className="mt-4 bg-gray-100 p-4 rounded">
              <BlockMath math="N = \frac{\log(1-p)}{\log(1-w^s)}" />
              <p className="text-sm mt-2">p = confidence, w = inlier ratio, s = sample size</p>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded">
            <h4 className="font-bold mb-2 flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              Key Insight
            </h4>
            <p>RANSAC can handle 50%+ outliers, making it essential for real-world feature matching where many incorrect matches occur.</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Image Stitching
          </h2>

          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">1</div>
              <div className="flex-1">
                <h5 className="font-bold">Detect features in all images</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">2</div>
              <div className="flex-1">
                <h5 className="font-bold">Match features between adjacent images</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">3</div>
              <div className="flex-1">
                <h5 className="font-bold">Estimate homographies with RANSAC</h5>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">4</div>
              <div className="flex-1">
                <h5 className="font-bold">Warp images and blend seams</h5>
              </div>
            </div>
          </div>

          <CodeBlock code={pythonCode} language="python" title="feature_matching.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 3 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://www.cs.ubc.ca/~lowe/papers/ijcv04.pdf" target="_blank" rel="noopener noreferrer" 
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  SIFT: Distinctive Image Features (David Lowe)
                </a>
              </li>
              <li>
                <a href="https://docs.opencv.org/4.x/dc/dc3/tutorial_py_matcher.html" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  OpenCV Feature Matching Tutorial
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/2" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Image Processing</span>
          </Link>
          <Link to="/module/4" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: Deep Learning</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module3
