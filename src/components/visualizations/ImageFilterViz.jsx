import { useState, useEffect, useRef } from 'react'
import { Sliders } from 'lucide-react'

const ImageFilterViz = () => {
  const canvasRef = useRef(null)
  const [filterType, setFilterType] = useState('original')
  const [kernelSize, setKernelSize] = useState(3)
  const [sigma, setSigma] = useState(1.0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Generate a sample image with geometric shapes
    const imageData = ctx.createImageData(width, height)
    const data = imageData.data

    // Create a simple pattern
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4

        // Create a pattern with circles and rectangles
        const centerX = width / 2
        const centerY = height / 2
        const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2)

        let value = 0
        if (dist < 50) {
          value = 255 // White circle
        } else if (x > width / 3 && x < (2 * width) / 3 && y > height / 3 && y < (2 * height) / 3) {
          value = 128 // Gray rectangle
        } else {
          value = 50 // Dark background
        }

        // Add some noise
        value += (Math.random() - 0.5) * 30

        data[idx] = value
        data[idx + 1] = value
        data[idx + 2] = value
        data[idx + 3] = 255
      }
    }

    // Apply filter based on selection
    let filteredData
    switch (filterType) {
      case 'blur':
        filteredData = applyGaussianBlur(data, width, height, sigma)
        break
      case 'sharpen':
        filteredData = applySharpen(data, width, height)
        break
      case 'edge':
        filteredData = applyEdgeDetection(data, width, height)
        break
      default:
        filteredData = data
    }

    const outputData = ctx.createImageData(width, height)
    outputData.data.set(filteredData)
    ctx.putImageData(outputData, 0, 0)
  }, [filterType, kernelSize, sigma])

  const applyGaussianBlur = (data, width, height, sigma) => {
    const result = new Uint8ClampedArray(data.length)
    const kernel = generateGaussianKernel(sigma)
    const kSize = kernel.length
    const kHalf = Math.floor(kSize / 2)

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let r = 0,
          g = 0,
          b = 0

        for (let ky = 0; ky < kSize; ky++) {
          for (let kx = 0; kx < kSize; kx++) {
            const py = Math.min(Math.max(y + ky - kHalf, 0), height - 1)
            const px = Math.min(Math.max(x + kx - kHalf, 0), width - 1)
            const idx = (py * width + px) * 4
            const kValue = kernel[ky][kx]

            r += data[idx] * kValue
            g += data[idx + 1] * kValue
            b += data[idx + 2] * kValue
          }
        }

        const idx = (y * width + x) * 4
        result[idx] = r
        result[idx + 1] = g
        result[idx + 2] = b
        result[idx + 3] = 255
      }
    }

    return result
  }

  const applySharpen = (data, width, height) => {
    const result = new Uint8ClampedArray(data.length)
    const kernel = [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0]
    ]

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let r = 0,
          g = 0,
          b = 0

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4
            const kValue = kernel[ky + 1][kx + 1]

            r += data[idx] * kValue
            g += data[idx + 1] * kValue
            b += data[idx + 2] * kValue
          }
        }

        const idx = (y * width + x) * 4
        result[idx] = Math.max(0, Math.min(255, r))
        result[idx + 1] = Math.max(0, Math.min(255, g))
        result[idx + 2] = Math.max(0, Math.min(255, b))
        result[idx + 3] = 255
      }
    }

    return result
  }

  const applyEdgeDetection = (data, width, height) => {
    const result = new Uint8ClampedArray(data.length)
    const sobelX = [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1]
    ]
    const sobelY = [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1]
    ]

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let gx = 0,
          gy = 0

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4
            const value = data[idx]

            gx += value * sobelX[ky + 1][kx + 1]
            gy += value * sobelY[ky + 1][kx + 1]
          }
        }

        const magnitude = Math.sqrt(gx * gx + gy * gy)
        const idx = (y * width + x) * 4

        result[idx] = magnitude
        result[idx + 1] = magnitude
        result[idx + 2] = magnitude
        result[idx + 3] = 255
      }
    }

    return result
  }

  const generateGaussianKernel = (sigma) => {
    const size = Math.ceil(sigma * 3) * 2 + 1
    const kernel = []
    const center = Math.floor(size / 2)
    let sum = 0

    for (let i = 0; i < size; i++) {
      kernel[i] = []
      for (let j = 0; j < size; j++) {
        const x = i - center
        const y = j - center
        const value = Math.exp(-(x * x + y * y) / (2 * sigma * sigma))
        kernel[i][j] = value
        sum += value
      }
    }

    // Normalize
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        kernel[i][j] /= sum
      }
    }

    return kernel
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 my-8">
      <div className="flex items-center space-x-2 mb-4">
        <Sliders className="w-6 h-6 text-primary-600" />
        <h3 className="text-2xl font-bold">Interactive Image Filtering</h3>
      </div>

      <p className="text-gray-600 mb-6">
        Experiment with different image filtering techniques to see how they affect the image in real-time.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Filter Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="original">Original</option>
              <option value="blur">Gaussian Blur</option>
              <option value="sharpen">Sharpen</option>
              <option value="edge">Edge Detection (Sobel)</option>
            </select>
          </div>

          {filterType === 'blur' && (
            <div>
              <label className="block font-semibold mb-2 text-gray-700">
                Sigma: {sigma.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.1"
                value={sigma}
                onChange={(e) => setSigma(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h4 className="font-semibold mb-2 text-blue-900">Current Filter:</h4>
            <p className="text-sm text-blue-800">
              {filterType === 'original' &&
                'No filtering applied. This is the original generated image.'}
              {filterType === 'blur' &&
                'Gaussian blur smooths the image by averaging pixel values with a Gaussian-weighted kernel.'}
              {filterType === 'sharpen' &&
                'Sharpening enhances edges by emphasizing high-frequency components.'}
              {filterType === 'edge' &&
                'Sobel edge detection finds edges by computing gradients in x and y directions.'}
            </p>
          </div>
        </div>

        <div>
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="w-full border-2 border-gray-300 rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  )
}

export default ImageFilterViz
