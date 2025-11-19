import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Code, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import ImageFilterViz from '../../components/visualizations/ImageFilterViz'
import ConvolutionViz from '../../components/visualizations/ConvolutionViz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module2 = () => {
  const quizQuestions = [
    {
      question: 'What is the main purpose of a Gaussian filter?',
      options: [
        'Edge detection',
        'Image sharpening',
        'Noise reduction and smoothing',
        'Histogram equalization'
      ],
      correctAnswer: 2,
      explanation: 'Gaussian filters are primarily used for noise reduction and image smoothing by averaging pixel values with a Gaussian-weighted kernel.'
    },
    {
      question: 'Which edge detection method uses two kernels to compute gradients in x and y directions?',
      options: [
        'Canny Edge Detector',
        'Sobel Operator',
        'Laplacian Operator',
        'Prewitt Operator'
      ],
      correctAnswer: 1,
      explanation: 'The Sobel operator uses two 3×3 kernels (Sobel X and Sobel Y) to compute approximations of the horizontal and vertical derivatives.'
    },
    {
      question: 'What does morphological erosion do to a binary image?',
      options: [
        'Enlarges bright regions',
        'Shrinks bright regions',
        'Detects edges',
        'Smooths the image'
      ],
      correctAnswer: 1,
      explanation: 'Erosion shrinks the bright (foreground) regions in a binary image by removing pixels at the boundaries of objects.'
    },
    {
      question: 'In the frequency domain, what do low frequencies represent?',
      options: [
        'Edges and fine details',
        'Noise',
        'Smooth regions and overall structure',
        'Texture'
      ],
      correctAnswer: 2,
      explanation: 'Low frequencies in the frequency domain correspond to smooth regions and the overall structure of the image, while high frequencies represent edges and fine details.'
    }
  ]

  const pythonConvolution = `import numpy as np
import cv2
from scipy import ndimage

def convolve2d(image, kernel):
    """
    Perform 2D convolution on an image with a kernel.

    Args:
        image: Input image (grayscale)
        kernel: Convolution kernel

    Returns:
        Convolved image
    """
    # Get dimensions
    img_height, img_width = image.shape
    kernel_height, kernel_width = kernel.shape

    # Calculate padding
    pad_h = kernel_height // 2
    pad_w = kernel_width // 2

    # Pad the image
    padded = np.pad(image, ((pad_h, pad_h), (pad_w, pad_w)), mode='edge')

    # Initialize output
    output = np.zeros_like(image, dtype=float)

    # Perform convolution
    for i in range(img_height):
        for j in range(img_width):
            # Extract region
            region = padded[i:i+kernel_height, j:j+kernel_width]
            # Element-wise multiplication and sum
            output[i, j] = np.sum(region * kernel)

    return output

# Example: Gaussian blur kernel
def gaussian_kernel(size, sigma=1):
    """Generate a Gaussian kernel."""
    kernel = np.fromfunction(
        lambda x, y: (1/(2*np.pi*sigma**2)) *
                     np.exp(-((x-(size-1)/2)**2 + (y-(size-1)/2)**2)/(2*sigma**2)),
        (size, size)
    )
    return kernel / np.sum(kernel)

# Load image
image = cv2.imread('image.jpg', cv2.IMREAD_GRAYSCALE)

# Create Gaussian kernel
kernel = gaussian_kernel(5, sigma=1.5)

# Apply convolution
blurred = convolve2d(image, kernel)

# Using OpenCV for comparison
blurred_cv = cv2.GaussianBlur(image, (5, 5), 1.5)

print("Custom convolution vs OpenCV:")
print(f"Max difference: {np.max(np.abs(blurred - blurred_cv))}")`

  const pythonEdgeDetection = `import cv2
import numpy as np
import matplotlib.pyplot as plt

def sobel_edge_detection(image):
    """
    Detect edges using Sobel operator.

    Args:
        image: Input grayscale image

    Returns:
        gradient_magnitude: Edge magnitude
        gradient_direction: Edge direction
    """
    # Sobel kernels
    sobel_x = np.array([[-1, 0, 1],
                        [-2, 0, 2],
                        [-1, 0, 1]])

    sobel_y = np.array([[-1, -2, -1],
                        [ 0,  0,  0],
                        [ 1,  2,  1]])

    # Apply Sobel filters
    grad_x = cv2.filter2D(image, cv2.CV_64F, sobel_x)
    grad_y = cv2.filter2D(image, cv2.CV_64F, sobel_y)

    # Calculate magnitude and direction
    magnitude = np.sqrt(grad_x**2 + grad_y**2)
    direction = np.arctan2(grad_y, grad_x)

    # Normalize magnitude to [0, 255]
    magnitude = (magnitude / magnitude.max() * 255).astype(np.uint8)

    return magnitude, direction

def canny_edge_detection(image, low_threshold=50, high_threshold=150):
    """
    Canny edge detection algorithm.

    Steps:
    1. Gaussian blur
    2. Gradient calculation
    3. Non-maximum suppression
    4. Double thresholding
    5. Edge tracking by hysteresis
    """
    # 1. Gaussian blur
    blurred = cv2.GaussianBlur(image, (5, 5), 1.4)

    # 2. Gradient calculation (using Sobel)
    grad_x = cv2.Sobel(blurred, cv2.CV_64F, 1, 0, ksize=3)
    grad_y = cv2.Sobel(blurred, cv2.CV_64F, 0, 1, ksize=3)

    magnitude = np.sqrt(grad_x**2 + grad_y**2)
    direction = np.arctan2(grad_y, grad_x) * 180 / np.pi

    # 3. Non-maximum suppression
    suppressed = non_maximum_suppression(magnitude, direction)

    # 4 & 5. Double thresholding and edge tracking
    edges = cv2.Canny(image, low_threshold, high_threshold)

    return edges

def non_maximum_suppression(magnitude, direction):
    """
    Suppress non-maximum pixels in the gradient magnitude.
    """
    M, N = magnitude.shape
    suppressed = np.zeros((M, N), dtype=np.float32)

    # Convert angle to 0-180 range
    angle = direction % 180

    for i in range(1, M-1):
        for j in range(1, N-1):
            # Determine neighbors based on gradient direction
            if (0 <= angle[i,j] < 22.5) or (157.5 <= angle[i,j] <= 180):
                neighbors = [magnitude[i, j-1], magnitude[i, j+1]]
            elif 22.5 <= angle[i,j] < 67.5:
                neighbors = [magnitude[i-1, j+1], magnitude[i+1, j-1]]
            elif 67.5 <= angle[i,j] < 112.5:
                neighbors = [magnitude[i-1, j], magnitude[i+1, j]]
            else:
                neighbors = [magnitude[i-1, j-1], magnitude[i+1, j+1]]

            # Suppress if not maximum
            if magnitude[i,j] >= max(neighbors):
                suppressed[i,j] = magnitude[i,j]

    return suppressed

# Example usage
image = cv2.imread('image.jpg', cv2.IMREAD_GRAYSCALE)

# Sobel
magnitude_sobel, direction_sobel = sobel_edge_detection(image)

# Canny
edges_canny = canny_edge_detection(image)

# Visualize
fig, axes = plt.subplots(1, 3, figsize=(15, 5))
axes[0].imshow(image, cmap='gray')
axes[0].set_title('Original')
axes[0].axis('off')

axes[1].imshow(magnitude_sobel, cmap='gray')
axes[1].set_title('Sobel Edge Detection')
axes[1].axis('off')

axes[2].imshow(edges_canny, cmap='gray')
axes[2].set_title('Canny Edge Detection')
axes[2].axis('off')

plt.tight_layout()
plt.show()`

  const pythonMorphology = `import cv2
import numpy as np
import matplotlib.pyplot as plt

def morphological_operations(image):
    """
    Demonstrate morphological operations on a binary image.

    Args:
        image: Binary image

    Returns:
        Dictionary of morphological operations
    """
    # Define structuring element (kernel)
    kernel = np.ones((5, 5), np.uint8)

    # Erosion: Shrinks bright regions
    erosion = cv2.erode(image, kernel, iterations=1)

    # Dilation: Expands bright regions
    dilation = cv2.dilate(image, kernel, iterations=1)

    # Opening: Erosion followed by dilation (removes small noise)
    opening = cv2.morphologyEx(image, cv2.MORPH_OPEN, kernel)

    # Closing: Dilation followed by erosion (fills small holes)
    closing = cv2.morphologyEx(image, cv2.MORPH_CLOSE, kernel)

    # Gradient: Difference between dilation and erosion (object boundaries)
    gradient = cv2.morphologyEx(image, cv2.MORPH_GRADIENT, kernel)

    # Top Hat: Difference between image and opening (small bright spots)
    tophat = cv2.morphologyEx(image, cv2.MORPH_TOPHAT, kernel)

    # Black Hat: Difference between closing and image (small dark spots)
    blackhat = cv2.morphologyEx(image, cv2.MORPH_BLACKHAT, kernel)

    return {
        'original': image,
        'erosion': erosion,
        'dilation': dilation,
        'opening': opening,
        'closing': closing,
        'gradient': gradient,
        'tophat': tophat,
        'blackhat': blackhat
    }

# Load and threshold an image
image = cv2.imread('image.jpg', cv2.IMREAD_GRAYSCALE)
_, binary = cv2.threshold(image, 127, 255, cv2.THRESH_BINARY)

# Apply morphological operations
results = morphological_operations(binary)

# Visualize
fig, axes = plt.subplots(2, 4, figsize=(16, 8))
axes = axes.ravel()

titles = list(results.keys())
for i, (title, img) in enumerate(results.items()):
    axes[i].imshow(img, cmap='gray')
    axes[i].set_title(title.capitalize())
    axes[i].axis('off')

plt.tight_layout()
plt.show()

# Example: Connected component analysis after morphology
num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(
    results['opening'], connectivity=8
)

print(f"Number of connected components: {num_labels - 1}")  # -1 to exclude background
print(f"Component centroids:\\n{centroids[1:]}")  # Exclude background`

  const pythonFrequency = `import cv2
import numpy as np
import matplotlib.pyplot as plt

def frequency_domain_filtering(image):
    """
    Demonstrate frequency domain filtering.

    Args:
        image: Grayscale input image

    Returns:
        Dictionary of filtered images
    """
    # Convert to float and compute DFT
    dft = np.fft.fft2(image)
    dft_shift = np.fft.fftshift(dft)  # Shift zero frequency to center

    # Magnitude spectrum (for visualization)
    magnitude_spectrum = 20 * np.log(np.abs(dft_shift) + 1)

    # Get image dimensions
    rows, cols = image.shape
    crow, ccol = rows // 2, cols // 2

    # Low-pass filter (removes high frequencies - smooths image)
    def create_lowpass_filter(shape, cutoff):
        rows, cols = shape
        crow, ccol = rows // 2, cols // 2
        mask = np.zeros((rows, cols), dtype=np.float32)
        for i in range(rows):
            for j in range(cols):
                if np.sqrt((i - crow)**2 + (j - ccol)**2) <= cutoff:
                    mask[i, j] = 1
        return mask

    # High-pass filter (removes low frequencies - enhances edges)
    def create_highpass_filter(shape, cutoff):
        return 1 - create_lowpass_filter(shape, cutoff)

    # Band-pass filter
    def create_bandpass_filter(shape, low_cutoff, high_cutoff):
        lowpass = create_lowpass_filter(shape, high_cutoff)
        highpass = create_highpass_filter(shape, low_cutoff)
        return lowpass * highpass

    # Apply filters
    lowpass_mask = create_lowpass_filter(image.shape, cutoff=30)
    highpass_mask = create_highpass_filter(image.shape, cutoff=30)
    bandpass_mask = create_bandpass_filter(image.shape, 20, 50)

    # Apply masks in frequency domain
    dft_lowpass = dft_shift * lowpass_mask
    dft_highpass = dft_shift * highpass_mask
    dft_bandpass = dft_shift * bandpass_mask

    # Inverse DFT to get filtered images
    img_lowpass = np.abs(np.fft.ifft2(np.fft.ifftshift(dft_lowpass)))
    img_highpass = np.abs(np.fft.ifft2(np.fft.ifftshift(dft_highpass)))
    img_bandpass = np.abs(np.fft.ifft2(np.fft.ifftshift(dft_bandpass)))

    return {
        'original': image,
        'spectrum': magnitude_spectrum,
        'lowpass': img_lowpass,
        'highpass': img_highpass,
        'bandpass': img_bandpass
    }

# Load image
image = cv2.imread('image.jpg', cv2.IMREAD_GRAYSCALE)

# Apply frequency domain filtering
results = frequency_domain_filtering(image)

# Visualize
fig, axes = plt.subplots(2, 3, figsize=(15, 10))

axes[0, 0].imshow(results['original'], cmap='gray')
axes[0, 0].set_title('Original Image')
axes[0, 0].axis('off')

axes[0, 1].imshow(results['spectrum'], cmap='gray')
axes[0, 1].set_title('Magnitude Spectrum')
axes[0, 1].axis('off')

axes[0, 2].imshow(results['lowpass'], cmap='gray')
axes[0, 2].set_title('Low-Pass Filtered (Smoothed)')
axes[0, 2].axis('off')

axes[1, 0].imshow(results['highpass'], cmap='gray')
axes[1, 0].set_title('High-Pass Filtered (Edges)')
axes[1, 0].axis('off')

axes[1, 1].imshow(results['bandpass'], cmap='gray')
axes[1, 1].set_title('Band-Pass Filtered')
axes[1, 1].axis('off')

plt.tight_layout()
plt.show()

# Denoising using frequency domain
def denoise_frequency_domain(noisy_image, cutoff=50):
    """Remove high-frequency noise."""
    dft = np.fft.fft2(noisy_image)
    dft_shift = np.fft.fftshift(dft)

    # Create low-pass filter
    mask = create_lowpass_filter(noisy_image.shape, cutoff)

    # Apply filter
    filtered_dft = dft_shift * mask

    # Inverse transform
    denoised = np.abs(np.fft.ifft2(np.fft.ifftshift(filtered_dft)))

    return denoised.astype(np.uint8)`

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
            <h1 className="text-4xl font-bold">Module 2</h1>
          </div>
          <h2 className="text-3xl font-bold">Image Processing</h2>
          <p className="text-xl text-primary-100 mt-2">
            Filtering, convolution, edge detection, morphological operations, and frequency analysis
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
              Image processing is the foundation of computer vision, involving techniques to enhance, transform,
              and analyze digital images. This module covers fundamental operations including spatial filtering,
              edge detection, morphological operations, and frequency domain analysis.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              These techniques are essential preprocessing steps for many computer vision tasks and form the
              basis for understanding more advanced concepts like convolutional neural networks.
            </p>
          </div>
        </section>

        {/* Convolution */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Convolution and Filtering
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2 text-blue-900">What is Convolution?</h4>
            <p className="text-gray-800">
              Convolution is a fundamental operation in image processing where a kernel (or filter) is applied
              to an image. The kernel slides across the image, and at each position, element-wise multiplication
              and summation are performed. This operation is the backbone of many image processing techniques
              and convolutional neural networks (CNNs).
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Mathematical Definition</h4>
            <p className="text-gray-700 mb-4">
              The 2D discrete convolution of an image <InlineMath math="I" /> with a kernel <InlineMath math="K" /> is:
            </p>
            <BlockMath math="(I * K)(x, y) = \sum_{i=-a}^{a} \sum_{j=-b}^{b} I(x-i, y-j) \cdot K(i, j)" />
            <p className="text-gray-700 mt-4">
              where the kernel size is <InlineMath math="(2a+1) \times (2b+1)" />.
            </p>
          </div>

          {/* Interactive Visualization */}
          <ConvolutionViz />

          <h3 className="text-2xl font-semibold mb-4 mt-8 text-gray-800">Common Filters</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Box Filter (Average)</h4>
              <p className="text-gray-700 mb-3">Simple averaging filter for smoothing:</p>
              <div className="bg-gray-100 p-4 rounded font-mono text-sm">
                <BlockMath math="\frac{1}{9}\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Gaussian Filter</h4>
              <p className="text-gray-700 mb-3">Weighted averaging based on Gaussian function:</p>
              <div className="bg-gray-100 p-4 rounded font-mono text-sm">
                <BlockMath math="G(x,y) = \frac{1}{2\pi\sigma^2}e^{-\frac{x^2+y^2}{2\sigma^2}}" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Sharpening Filter</h4>
              <p className="text-gray-700 mb-3">Enhances edges and details:</p>
              <div className="bg-gray-100 p-4 rounded font-mono text-sm">
                <BlockMath math="\begin{bmatrix} 0 & -1 & 0 \\ -1 & 5 & -1 \\ 0 & -1 & 0 \end{bmatrix}" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Median Filter</h4>
              <p className="text-gray-700 mb-3">
                Non-linear filter that replaces each pixel with the median of its neighborhood.
                Excellent for salt-and-pepper noise removal while preserving edges.
              </p>
            </div>
          </div>

          <CodeBlock code={pythonConvolution} language="python" title="convolution.py" />

          {/* Interactive Filter Visualization */}
          <ImageFilterViz />
        </section>

        {/* Edge Detection */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Edge Detection
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              Edges are significant local changes in image intensity and often indicate object boundaries.
              Edge detection is crucial for segmentation, feature extraction, and object recognition.
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Gradient-Based Methods</h3>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Image Gradient</h4>
            <p className="text-gray-700 mb-4">
              The gradient at a point gives the direction of maximum intensity change:
            </p>
            <BlockMath math="\nabla I = \begin{bmatrix} \frac{\partial I}{\partial x} \\ \frac{\partial I}{\partial y} \end{bmatrix}" />
            <p className="text-gray-700 mt-4">Magnitude and direction:</p>
            <BlockMath math="|\nabla I| = \sqrt{\left(\frac{\partial I}{\partial x}\right)^2 + \left(\frac{\partial I}{\partial y}\right)^2}" />
            <BlockMath math="\theta = \arctan\left(\frac{\partial I / \partial y}{\partial I / \partial x}\right)" />
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Sobel Operator</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold mb-3">Sobel X (Horizontal Edges)</h4>
              <BlockMath math="S_x = \begin{bmatrix} -1 & 0 & 1 \\ -2 & 0 & 2 \\ -1 & 0 & 1 \end{bmatrix}" />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold mb-3">Sobel Y (Vertical Edges)</h4>
              <BlockMath math="S_y = \begin{bmatrix} -1 & -2 & -1 \\ 0 & 0 & 0 \\ 1 & 2 & 1 \end{bmatrix}" />
            </div>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Canny Edge Detection</h3>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Multi-Stage Algorithm</h4>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>
                <strong>Noise Reduction:</strong> Apply Gaussian blur to reduce noise
              </li>
              <li>
                <strong>Gradient Calculation:</strong> Compute intensity gradients using Sobel
              </li>
              <li>
                <strong>Non-Maximum Suppression:</strong> Thin edges by keeping only local maxima
              </li>
              <li>
                <strong>Double Thresholding:</strong> Classify edges as strong, weak, or non-edges
              </li>
              <li>
                <strong>Edge Tracking by Hysteresis:</strong> Connect weak edges to strong edges
              </li>
            </ol>
          </div>

          <CodeBlock code={pythonEdgeDetection} language="python" title="edge_detection.py" />

          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 my-6 rounded">
            <h4 className="font-bold text-lg mb-2 flex items-center text-amber-900">
              <Brain className="w-5 h-5 mr-2" />
              Key Insight
            </h4>
            <p className="text-gray-800">
              Canny edge detection is considered optimal because it satisfies three criteria:
              <strong> good detection</strong> (low error rate),
              <strong> good localization</strong> (edges close to true edges), and
              <strong> single response</strong> (one detector response per edge).
            </p>
          </div>
        </section>

        {/* Morphological Operations */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Morphological Operations
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              Morphological operations process images based on shapes using a structuring element.
              They're primarily used with binary images but can be extended to grayscale.
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Basic Operations</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Erosion</h4>
              <p className="text-gray-700 mb-3">
                Shrinks objects by removing boundary pixels:
              </p>
              <BlockMath math="A \ominus B = \{z | (B)_z \subseteq A\}" />
              <p className="text-sm text-gray-600 mt-2">
                Useful for: removing small noise, separating objects
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Dilation</h4>
              <p className="text-gray-700 mb-3">
                Expands objects by adding boundary pixels:
              </p>
              <BlockMath math="A \oplus B = \{z | (\hat{B})_z \cap A \neq \emptyset\}" />
              <p className="text-sm text-gray-600 mt-2">
                Useful for: filling holes, connecting components
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Opening</h4>
              <p className="text-gray-700 mb-3">
                Erosion followed by dilation:
              </p>
              <BlockMath math="A \circ B = (A \ominus B) \oplus B" />
              <p className="text-sm text-gray-600 mt-2">
                Useful for: removing small bright spots, smoothing boundaries
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Closing</h4>
              <p className="text-gray-700 mb-3">
                Dilation followed by erosion:
              </p>
              <BlockMath math="A \bullet B = (A \oplus B) \ominus B" />
              <p className="text-sm text-gray-600 mt-2">
                Useful for: filling small holes, connecting nearby objects
              </p>
            </div>
          </div>

          <CodeBlock code={pythonMorphology} language="python" title="morphology.py" />
        </section>

        {/* Frequency Domain */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Frequency Domain Analysis
          </h2>

          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-gray-700">
              Images can be analyzed in the frequency domain using the Fourier Transform. This perspective
              reveals patterns that are difficult to see in the spatial domain and enables powerful filtering techniques.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">2D Discrete Fourier Transform</h4>
            <p className="text-gray-700 mb-4">
              Transform an image from spatial domain to frequency domain:
            </p>
            <BlockMath math="F(u,v) = \sum_{x=0}^{M-1} \sum_{y=0}^{N-1} f(x,y) e^{-j2\pi(ux/M + vy/N)}" />
            <p className="text-gray-700 mt-4">Inverse transform:</p>
            <BlockMath math="f(x,y) = \frac{1}{MN} \sum_{u=0}^{M-1} \sum_{v=0}^{N-1} F(u,v) e^{j2\pi(ux/M + vy/N)}" />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2 text-blue-900">Frequency Domain Concepts</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              <li><strong>Low frequencies:</strong> Smooth regions, overall structure</li>
              <li><strong>High frequencies:</strong> Edges, noise, fine details</li>
              <li><strong>Magnitude spectrum:</strong> Shows frequency content strength</li>
              <li><strong>Phase spectrum:</strong> Contains spatial information</li>
            </ul>
          </div>

          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Frequency Domain Filters</h3>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-bold mb-2 text-primary-700">Low-Pass Filter</h4>
              <p className="text-sm text-gray-700">
                Allows low frequencies, smooths image
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-bold mb-2 text-primary-700">High-Pass Filter</h4>
              <p className="text-sm text-gray-700">
                Allows high frequencies, enhances edges
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-bold mb-2 text-primary-700">Band-Pass Filter</h4>
              <p className="text-sm text-gray-700">
                Allows specific frequency range
              </p>
            </div>
          </div>

          <CodeBlock code={pythonFrequency} language="python" title="frequency_domain.py" />
        </section>

        {/* Exercises */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            Exercises
          </h2>

          <div className="space-y-4">
            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
              <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 1: Custom Filters</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-800">
                <li>Implement your own convolution function from scratch (no libraries)</li>
                <li>Create and apply custom kernels for different effects</li>
                <li>Compare performance with OpenCV's filter2D function</li>
                <li>Experiment with different boundary handling methods</li>
              </ol>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
              <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 2: Edge Detection Comparison</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-800">
                <li>Apply Sobel, Prewitt, and Canny edge detectors to the same image</li>
                <li>Vary parameters (thresholds, kernel sizes) and observe effects</li>
                <li>Compare results qualitatively and quantitatively</li>
                <li>Identify scenarios where each method excels</li>
              </ol>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
              <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 3: Morphological Processing</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-800">
                <li>Create a binary image with noise and holes</li>
                <li>Design a morphological processing pipeline to clean it</li>
                <li>Extract connected components and measure their properties</li>
                <li>Implement hit-or-miss transform for pattern detection</li>
              </ol>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
              <h4 className="font-bold text-lg mb-2 text-yellow-900">Exercise 4: Frequency Domain</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-800">
                <li>Analyze the frequency spectrum of different image types</li>
                <li>Implement a notch filter to remove periodic noise</li>
                <li>Compare spatial vs frequency domain filtering</li>
                <li>Reconstruct images using only magnitude or phase information</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Quiz */}
        <Quiz questions={quizQuestions} title="Module 2 Quiz: Test Your Understanding" />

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
                  Computer Vision: Algorithms and Applications - Chapter 3
                </a>
                <p className="text-sm text-gray-600">Image processing fundamentals</p>
              </li>
              <li>
                <a
                  href="https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  OpenCV Python Tutorials - Image Filtering
                </a>
                <p className="text-sm text-gray-600">Practical filtering techniques</p>
              </li>
              <li>
                <a
                  href="https://www.robots.ox.ac.uk/~vgg/research/texclass/filters.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Visual Geometry Group - Filter Banks
                </a>
                <p className="text-sm text-gray-600">Advanced filtering concepts</p>
              </li>
              <li>
                <a
                  href="https://homepages.inf.ed.ac.uk/rbf/HIPR2/hipr_top.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Hypermedia Image Processing Reference
                </a>
                <p className="text-sm text-gray-600">Comprehensive image processing resource</p>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link
            to="/module/1"
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Foundations</span>
          </Link>
          <Link
            to="/module/3"
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            <span>Next: Feature Detection</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module2
