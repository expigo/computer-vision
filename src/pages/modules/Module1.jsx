import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Code, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module1 = () => {
  const quizQuestions = [
    {
      question: 'What is the pinhole camera model based on?',
      options: [
        'Diffraction of light',
        'Perspective projection',
        'Orthographic projection',
        'Spherical projection'
      ],
      correctAnswer: 1,
      explanation: 'The pinhole camera model is based on perspective projection, where 3D points are projected onto a 2D image plane through a single point (the pinhole).'
    },
    {
      question: 'In the HSV color space, what does the H component represent?',
      options: [
        'Brightness',
        'Saturation',
        'Hue (color type)',
        'Intensity'
      ],
      correctAnswer: 2,
      explanation: 'In HSV (Hue, Saturation, Value), the H component represents the hue, which is the color type (red, green, blue, etc.) measured as an angle from 0-360 degrees.'
    },
    {
      question: 'What does a homogeneous transformation matrix combine?',
      options: [
        'Only rotation',
        'Only translation',
        'Rotation and translation',
        'Scaling and shearing'
      ],
      correctAnswer: 2,
      explanation: 'A homogeneous transformation matrix combines both rotation and translation into a single matrix operation, making it very useful for computer vision and graphics.'
    },
    {
      question: 'What information does an image histogram provide?',
      options: [
        'The spatial distribution of pixels',
        'The frequency distribution of pixel intensities',
        'The color palette of the image',
        'The edge information'
      ],
      correctAnswer: 1,
      explanation: 'An image histogram shows the frequency distribution of pixel intensities, helping us understand the tonal distribution and contrast in an image.'
    }
  ]

  const pythonCode1 = `import numpy as np
import cv2
from matplotlib import pyplot as plt

# Load an image
image = cv2.imread('image.jpg')

# Convert BGR to RGB (OpenCV loads in BGR)
image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

# Display the image
plt.figure(figsize=(10, 6))
plt.imshow(image_rgb)
plt.title('Original Image')
plt.axis('off')
plt.show()

# Get image properties
height, width, channels = image.shape
print(f"Image dimensions: {width} x {height}")
print(f"Number of channels: {channels}")
print(f"Data type: {image.dtype}")`

  const pythonCode2 = `import cv2
import numpy as np

# Convert RGB to different color spaces
image_rgb = cv2.imread('image.jpg')

# Convert to Grayscale
gray = cv2.cvtColor(image_rgb, cv2.COLOR_BGR2GRAY)

# Convert to HSV
hsv = cv2.cvtColor(image_rgb, cv2.COLOR_BGR2HSV)

# Convert to LAB
lab = cv2.cvtColor(image_rgb, cv2.COLOR_BGR2LAB)

# Split HSV channels
h, s, v = cv2.split(hsv)

print(f"Hue range: [{h.min()}, {h.max()}]")
print(f"Saturation range: [{s.min()}, {s.max()}]")
print(f"Value range: [{v.min()}, {v.max()}]")`

  const pythonCode3 = `import cv2
import numpy as np

# Define a 2D rotation matrix
def rotation_matrix_2d(angle_degrees):
    """
    Create a 2D rotation matrix for the given angle.

    Args:
        angle_degrees: Rotation angle in degrees

    Returns:
        2x2 rotation matrix
    """
    theta = np.radians(angle_degrees)
    cos_theta = np.cos(theta)
    sin_theta = np.sin(theta)

    return np.array([
        [cos_theta, -sin_theta],
        [sin_theta, cos_theta]
    ])

# Rotate an image
image = cv2.imread('image.jpg')
height, width = image.shape[:2]

# Get rotation matrix from OpenCV (includes translation to keep image centered)
center = (width // 2, height // 2)
angle = 45  # degrees
scale = 1.0

rotation_mat = cv2.getRotationMatrix2D(center, angle, scale)

# Apply rotation
rotated = cv2.warpAffine(image, rotation_mat, (width, height))

# Apply translation
translation_mat = np.float32([[1, 0, 100], [0, 1, 50]])  # Move 100px right, 50px down
translated = cv2.warpAffine(image, translation_mat, (width, height))`

  const pythonCode4 = `import cv2
import numpy as np
import matplotlib.pyplot as plt

# Compute and display histogram
image = cv2.imread('image.jpg', cv2.IMREAD_GRAYSCALE)

# Calculate histogram
hist = cv2.calcHist([image], [0], None, [256], [0, 256])

# Plot histogram
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
plt.imshow(image, cmap='gray')
plt.title('Original Image')
plt.axis('off')

plt.subplot(1, 2, 2)
plt.plot(hist, color='black')
plt.xlabel('Pixel Intensity')
plt.ylabel('Frequency')
plt.title('Histogram')
plt.xlim([0, 256])
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# Histogram equalization for contrast enhancement
equalized = cv2.equalizeHist(image)

# Compare original and equalized
fig, axes = plt.subplots(2, 2, figsize=(12, 10))

axes[0, 0].imshow(image, cmap='gray')
axes[0, 0].set_title('Original Image')
axes[0, 0].axis('off')

axes[0, 1].plot(cv2.calcHist([image], [0], None, [256], [0, 256]))
axes[0, 1].set_title('Original Histogram')
axes[0, 1].set_xlim([0, 256])

axes[1, 0].imshow(equalized, cmap='gray')
axes[1, 0].set_title('Equalized Image')
axes[1, 0].axis('off')

axes[1, 1].plot(cv2.calcHist([equalized], [0], None, [256], [0, 256]))
axes[1, 1].set_title('Equalized Histogram')
axes[1, 1].set_xlim([0, 256])

plt.tight_layout()
plt.show()`

  const pythonCode5 = `import numpy as np

class PinholeCamera:
    """
    A simple pinhole camera model implementation.
    """

    def __init__(self, focal_length, image_size, sensor_size):
        """
        Initialize camera parameters.

        Args:
            focal_length: Focal length in mm
            image_size: Tuple of (width, height) in pixels
            sensor_size: Tuple of (width, height) in mm
        """
        self.f = focal_length
        self.image_size = image_size
        self.sensor_size = sensor_size

        # Calculate pixel size
        self.pixel_size = (
            sensor_size[0] / image_size[0],
            sensor_size[1] / image_size[1]
        )

        # Principal point (image center)
        self.cx = image_size[0] / 2
        self.cy = image_size[1] / 2

        # Build intrinsic matrix K
        fx = focal_length / self.pixel_size[0]
        fy = focal_length / self.pixel_size[1]

        self.K = np.array([
            [fx,  0, self.cx],
            [0,  fy, self.cy],
            [0,   0,       1]
        ])

    def project_point(self, point_3d):
        """
        Project a 3D point to 2D image coordinates.

        Args:
            point_3d: 3D point [X, Y, Z] in camera coordinates

        Returns:
            2D image coordinates [u, v]
        """
        # Convert to homogeneous coordinates
        point_3d_h = np.append(point_3d, 1)

        # Project using camera matrix
        point_2d_h = self.K @ point_3d[:3]

        # Normalize by Z coordinate
        u = point_2d_h[0] / point_2d_h[2]
        v = point_2d_h[1] / point_2d_h[2]

        return np.array([u, v])

    def get_field_of_view(self):
        """Calculate horizontal and vertical field of view in degrees."""
        fov_h = 2 * np.arctan(self.sensor_size[0] / (2 * self.f))
        fov_v = 2 * np.arctan(self.sensor_size[1] / (2 * self.f))

        return np.degrees(fov_h), np.degrees(fov_v)

# Example usage
camera = PinholeCamera(
    focal_length=50,  # 50mm lens
    image_size=(1920, 1080),  # Full HD
    sensor_size=(36, 24)  # Full frame sensor
)

print("Camera Intrinsic Matrix:")
print(camera.K)
print(f"\\nField of View: {camera.get_field_of_view()}")

# Project a 3D point
point_3d = np.array([1.0, 0.5, 5.0])  # Point 5 meters away
point_2d = camera.project_point(point_3d)
print(f"\\n3D Point {point_3d} projects to 2D point {point_2d}")`

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Module 1</h1>
          </div>
          <h2 className="text-3xl font-bold">Foundations of Computer Vision</h2>
          <p className="text-xl text-primary-100 mt-2">
            Understanding image formation, camera models, color spaces, and geometric transformations
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed">
              Computer Vision is the field of study that enables computers to gain high-level understanding
              from digital images or videos. Before diving into advanced algorithms, we must understand the
              fundamental principles of how images are formed, represented, and transformed.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              This module covers the essential mathematical and physical foundations that underpin all computer
              vision systems: from how cameras capture 3D scenes as 2D images, to how we represent and manipulate
              visual information digitally.
            </p>
          </div>
        </section>

        {/* Image Formation */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Image Formation & Camera Models
          </h2>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">The Pinhole Camera Model</h3>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2 text-blue-900">Theory</h4>
            <p className="text-gray-800 mb-4">
              The pinhole camera is the simplest camera model and forms the basis for understanding image formation.
              Light from a 3D point in the world passes through a small aperture (pinhole) and projects onto an
              image plane, creating an inverted image.
            </p>
            <p className="text-gray-800">
              This process follows the principle of <strong>perspective projection</strong>, where the relationship
              between 3D world coordinates and 2D image coordinates is determined by similar triangles.
            </p>
          </div>

          <h4 className="text-xl font-semibold mb-3">Mathematical Formulation</h4>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="mb-4 text-gray-700">
              For a point <InlineMath math="P = (X, Y, Z)" /> in 3D space, its projection onto the image plane
              at coordinates <InlineMath math="p = (x, y)" /> is given by:
            </p>
            <BlockMath math="x = f\frac{X}{Z}, \quad y = f\frac{Y}{Z}" />
            <p className="mt-4 text-gray-700">
              where <InlineMath math="f" /> is the focal length of the camera.
            </p>
            <p className="mt-4 text-gray-700">
              In homogeneous coordinates, this can be expressed as a matrix multiplication:
            </p>
            <BlockMath math="\begin{bmatrix} x \\ y \\ 1 \end{bmatrix} = \frac{1}{Z} \begin{bmatrix} f & 0 & 0 & 0 \\ 0 & f & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix} \begin{bmatrix} X \\ Y \\ Z \\ 1 \end{bmatrix}" />
          </div>

          <h4 className="text-xl font-semibold mb-3">Camera Intrinsic Matrix</h4>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="mb-4 text-gray-700">
              The intrinsic matrix <InlineMath math="K" /> encapsulates the internal camera parameters:
            </p>
            <BlockMath math="K = \begin{bmatrix} f_x & s & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}" />
            <p className="mt-4 text-gray-700">where:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
              <li><InlineMath math="f_x, f_y" /> are the focal lengths in pixel units</li>
              <li><InlineMath math="c_x, c_y" /> is the principal point (optical center)</li>
              <li><InlineMath math="s" /> is the skew coefficient (usually 0)</li>
            </ul>
          </div>

          <h4 className="text-xl font-semibold mb-3">Python Implementation</h4>
          <CodeBlock code={pythonCode5} language="python" title="pinhole_camera.py" />

          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 my-6 rounded">
            <h4 className="font-bold text-lg mb-2 flex items-center text-amber-900">
              <Brain className="w-5 h-5 mr-2" />
              Key Insight
            </h4>
            <p className="text-gray-800">
              The pinhole camera model demonstrates that the 3D to 2D projection is fundamentally a
              <strong> loss of information</strong> - the depth (Z) coordinate is lost in the projection.
              This is why depth estimation is one of the fundamental challenges in computer vision!
            </p>
          </div>
        </section>

        {/* Color Spaces */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Color Spaces and Representation
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              Digital images represent color in various color spaces, each with specific advantages for
              different applications. Understanding these representations is crucial for image processing and analysis.
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">RGB (Red, Green, Blue)</h3>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="text-gray-700 mb-4">
              RGB is an <strong>additive color model</strong> where colors are created by combining red, green,
              and blue light. Each pixel is represented by three values, typically in the range [0, 255].
            </p>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-red-500 h-20 rounded flex items-center justify-center text-white font-bold">
                Red Channel
              </div>
              <div className="bg-green-500 h-20 rounded flex items-center justify-center text-white font-bold">
                Green Channel
              </div>
              <div className="bg-blue-500 h-20 rounded flex items-center justify-center text-white font-bold">
                Blue Channel
              </div>
            </div>
            <p className="text-gray-700 mt-4">
              <strong>Usage:</strong> Display devices, image storage, neural networks
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">HSV (Hue, Saturation, Value)</h3>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="text-gray-700 mb-4">
              HSV is more intuitive for humans and separates color information (Hue) from intensity (Value).
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Hue (H):</strong> Color type, represented as an angle [0°, 360°]</li>
              <li><strong>Saturation (S):</strong> Color purity/intensity [0, 100%]</li>
              <li><strong>Value (V):</strong> Brightness [0, 100%]</li>
            </ul>
            <p className="text-gray-700 mt-4">
              <strong>Usage:</strong> Color-based segmentation, tracking, image enhancement
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Grayscale</h3>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="text-gray-700 mb-4">
              Grayscale images have a single channel representing luminance. Conversion from RGB:
            </p>
            <BlockMath math="Gray = 0.299 \cdot R + 0.587 \cdot G + 0.114 \cdot B" />
            <p className="text-gray-700 mt-4">
              These weights approximate human perception, where we're most sensitive to green.
            </p>
          </div>

          <CodeBlock code={pythonCode2} language="python" title="color_spaces.py" />
        </section>

        {/* Geometric Transformations */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Geometric Transformations
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              Geometric transformations modify the spatial relationships between pixels. These operations are
              fundamental for image alignment, augmentation, and 3D reconstruction.
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">2D Transformations</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Translation</h4>
              <p className="text-gray-700 mb-3">Shifts all points by a constant offset:</p>
              <BlockMath math="\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} x \\ y \end{bmatrix} + \begin{bmatrix} t_x \\ t_y \end{bmatrix}" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Rotation</h4>
              <p className="text-gray-700 mb-3">Rotates points around the origin by angle θ:</p>
              <BlockMath math="R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Scaling</h4>
              <p className="text-gray-700 mb-3">Scales coordinates by factors sx, sy:</p>
              <BlockMath math="S = \begin{bmatrix} s_x & 0 \\ 0 & s_y \end{bmatrix}" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Shearing</h4>
              <p className="text-gray-700 mb-3">Skews the shape:</p>
              <BlockMath math="Sh = \begin{bmatrix} 1 & sh_x \\ sh_y & 1 \end{bmatrix}" />
            </div>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Homogeneous Coordinates</h3>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <p className="text-gray-700 mb-4">
              Homogeneous coordinates allow us to represent translation as matrix multiplication,
              enabling composition of transformations:
            </p>
            <BlockMath math="\begin{bmatrix} x' \\ y' \\ 1 \end{bmatrix} = \begin{bmatrix} r_{11} & r_{12} & t_x \\ r_{21} & r_{22} & t_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}" />
            <p className="text-gray-700 mt-4">
              This 3×3 matrix combines rotation (R) and translation (t) in a single operation.
            </p>
          </div>

          <CodeBlock code={pythonCode3} language="python" title="geometric_transforms.py" />
        </section>

        {/* Image Histograms */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Image Histograms
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              An image histogram is a graphical representation of the tonal distribution in a digital image.
              It plots the number of pixels for each intensity value.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Mathematical Definition</h4>
            <p className="text-gray-700 mb-3">
              For a grayscale image with L intensity levels (typically L=256):
            </p>
            <BlockMath math="h(i) = \sum_{x=0}^{W-1} \sum_{y=0}^{H-1} \delta(I(x,y), i)" />
            <p className="text-gray-700 mt-3">
              where <InlineMath math="\delta(a, b) = 1" /> if <InlineMath math="a = b" />, otherwise 0.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="font-bold mb-3 text-blue-900">Applications</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Contrast analysis</li>
                <li>Brightness assessment</li>
                <li>Thresholding</li>
                <li>Histogram equalization</li>
                <li>Image comparison</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-bold mb-3 text-green-900">Histogram Equalization</h4>
              <p className="text-gray-700 mb-2">
                Enhances contrast by spreading out intensity values:
              </p>
              <BlockMath math="s = T(r) = (L-1) \sum_{j=0}^{r} p_r(j)" />
              <p className="text-gray-700 text-sm mt-2">
                where <InlineMath math="p_r(j)" /> is the probability of intensity j.
              </p>
            </div>
          </div>

          <CodeBlock code={pythonCode4} language="python" title="histogram_analysis.py" />
        </section>

        {/* Basic Operations */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            5. Basic Image Operations
          </h2>

          <CodeBlock code={pythonCode1} language="python" title="basic_operations.py" />

          <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 my-6 rounded">
            <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 1: Image Properties</h4>
            <p className="text-gray-800 mb-4">
              Load an image of your choice and:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-800">
              <li>Print its dimensions, data type, and number of channels</li>
              <li>Convert it to grayscale and HSV color spaces</li>
              <li>Extract and visualize each channel separately</li>
              <li>Compute and plot the histogram for each channel</li>
            </ol>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 my-6 rounded">
            <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 2: Geometric Transformations</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-800">
              <li>Implement a function to rotate an image by any angle</li>
              <li>Create a composite transformation that rotates, scales, and translates</li>
              <li>Apply perspective transformation to simulate different viewpoints</li>
              <li>Compare different interpolation methods (nearest, bilinear, bicubic)</li>
            </ol>
          </div>
        </section>

        {/* Quiz */}
        <Quiz questions={quizQuestions} title="Module 1 Quiz: Test Your Understanding" />

        {/* Resources */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            Additional Resources
          </h2>

          <div className="bg-gray-100 rounded-lg p-6">
            <h4 className="font-bold text-lg mb-4 flex items-center">
              <ExternalLink className="w-5 h-5 mr-2 text-primary-600" />
              Further Reading
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://szeliski.org/Book/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Computer Vision: Algorithms and Applications - Chapter 2
                </a>
                <p className="text-sm text-gray-600">Image formation and camera models</p>
              </li>
              <li>
                <a
                  href="https://docs.opencv.org/4.x/d9/df8/tutorial_root.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  OpenCV Tutorials - Core Operations
                </a>
                <p className="text-sm text-gray-600">Practical image processing with OpenCV</p>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=dTr_bsjcXFA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  First Principles of Computer Vision - Camera Model
                </a>
                <p className="text-sm text-gray-600">Video lecture on pinhole camera mathematics</p>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/module/2"
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            <span>Next: Image Processing</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module1
