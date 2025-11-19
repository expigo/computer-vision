import { useState, useEffect, useRef } from 'react'
import { Sliders } from 'lucide-react'

const HarrisCornerViz = () => {
  const canvasRef = useRef(null)
  const [threshold, setThreshold] = useState(0.01)
  const [corners, setCorners] = useState([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Create a synthetic image with corners
    const imageData = ctx.createImageData(width, height)
    const data = imageData.data

    // Draw some rectangles and shapes to create corners
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4
        let value = 50 // dark background

        // Create rectangles with corners
        if ((x > 50 && x < 150 && y > 50 && y < 150) ||
            (x > 200 && x < 350 && y > 100 && y < 200) ||
            (x > 100 && x < 250 && y > 200 && y < 280)) {
          value = 200 // bright rectangles
        }

        data[idx] = value
        data[idx + 1] = value
        data[idx + 2] = value
        data[idx + 3] = 255
      }
    }

    ctx.putImageData(imageData, 0, 0)

    // Detect corners (simplified Harris corner detection)
    const detectedCorners = detectCorners(data, width, height, threshold)
    setCorners(detectedCorners)

    // Draw corners
    detectedCorners.forEach(corner => {
      ctx.fillStyle = 'rgba(255, 0, 0, 0.7)'
      ctx.beginPath()
      ctx.arc(corner.x, corner.y, 5, 0, 2 * Math.PI)
      ctx.fill()

      ctx.strokeStyle = 'rgba(0, 255, 0, 0.7)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(corner.x, corner.y, 8, 0, 2 * Math.PI)
      ctx.stroke()
    })
  }, [threshold])

  const detectCorners = (data, width, height, thresh) => {
    const corners = []
    const windowSize = 3
    const k = 0.04

    for (let y = windowSize; y < height - windowSize; y += 5) {
      for (let x = windowSize; x < width - windowSize; x += 5) {
        // Compute gradients
        let Ix = 0, Iy = 0, IxIy = 0

        for (let dy = -windowSize; dy <= windowSize; dy++) {
          for (let dx = -windowSize; dx <= windowSize; dx++) {
            const idx = ((y + dy) * width + (x + dx)) * 4
            const idx_x = ((y + dy) * width + (x + dx + 1)) * 4
            const idx_y = ((y + dy + 1) * width + (x + dx)) * 4

            const gx = (data[idx_x] - data[idx]) / 255
            const gy = (data[idx_y] - data[idx]) / 255

            Ix += gx * gx
            Iy += gy * gy
            IxIy += gx * gy
          }
        }

        // Harris corner response
        const det = Ix * Iy - IxIy * IxIy
        const trace = Ix + Iy
        const response = det - k * trace * trace

        if (response > thresh) {
          corners.push({ x, y, response })
        }
      }
    }

    return corners
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 my-8">
      <div className="flex items-center space-x-2 mb-4">
        <Sliders className="w-6 h-6 text-primary-600" />
        <h3 className="text-2xl font-bold">Harris Corner Detection</h3>
      </div>

      <p className="text-gray-600 mb-6">
        Adjust the threshold to detect corners in the synthetic image. Red circles indicate detected corners.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="w-full border-2 border-gray-300 rounded-lg shadow-md"
          />
        </div>

        <div className="space-y-4">
          <div>
            <label className="block font-semibold mb-2 text-gray-700">
              Corner Threshold: {threshold.toFixed(3)}
            </label>
            <input
              type="range"
              min="0.001"
              max="0.05"
              step="0.001"
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h4 className="font-semibold mb-2 text-blue-900">Detected Corners</h4>
            <p className="text-lg font-bold text-blue-800">{corners.length} corners found</p>
            <p className="text-sm text-gray-700 mt-2">
              Harris detector finds points where gradients change significantly in multiple directions.
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded">
            <h4 className="font-semibold mb-2">How it works:</h4>
            <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
              <li>Compute image gradients (Ix, Iy)</li>
              <li>Build structure tensor M</li>
              <li>Compute corner response R</li>
              <li>Apply threshold to detect corners</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HarrisCornerViz
