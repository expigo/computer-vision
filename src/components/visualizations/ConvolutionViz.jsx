import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const ConvolutionViz = () => {
  const canvasRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [speed, setSpeed] = useState(500)

  const imageSize = 8
  const kernelSize = 3
  const cellSize = 40

  const kernel = [
    [1, 0, -1],
    [2, 0, -2],
    [1, 0, -1]
  ]

  const image = Array(imageSize)
    .fill(0)
    .map(() =>
      Array(imageSize)
        .fill(0)
        .map(() => Math.floor(Math.random() * 256))
    )

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setPosition((prev) => {
        const maxX = imageSize - kernelSize
        const maxY = imageSize - kernelSize
        const newX = prev.x + 1

        if (newX > maxX) {
          const newY = prev.y + 1
          if (newY > maxY) {
            setIsPlaying(false)
            return { x: 0, y: 0 }
          }
          return { x: 0, y: newY }
        }
        return { x: newX, y: prev.y }
      })
    }, speed)

    return () => clearInterval(interval)
  }, [isPlaying, speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw image grid
    for (let y = 0; y < imageSize; y++) {
      for (let x = 0; x < imageSize; x++) {
        const value = image[y][x]
        const isUnderKernel =
          x >= position.x &&
          x < position.x + kernelSize &&
          y >= position.y &&
          y < position.y + kernelSize

        ctx.fillStyle = isUnderKernel
          ? `rgba(59, 130, 246, 0.3)`
          : `rgb(${value}, ${value}, ${value})`
        ctx.fillRect(x * cellSize, y * cellSize, cellSize - 2, cellSize - 2)

        // Draw value
        ctx.fillStyle = isUnderKernel ? '#1e40af' : '#666'
        ctx.font = '10px monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(value, x * cellSize + cellSize / 2, y * cellSize + cellSize / 2)
      }
    }

    // Draw kernel overlay
    ctx.strokeStyle = '#2563eb'
    ctx.lineWidth = 3
    ctx.strokeRect(
      position.x * cellSize,
      position.y * cellSize,
      kernelSize * cellSize,
      kernelSize * cellSize
    )

    // Calculate convolution result
    let result = 0
    for (let ky = 0; ky < kernelSize; ky++) {
      for (let kx = 0; kx < kernelSize; kx++) {
        const imgY = position.y + ky
        const imgX = position.x + kx
        if (imgY < imageSize && imgX < imageSize) {
          result += image[imgY][imgX] * kernel[ky][kx]
        }
      }
    }

    // Display result
    ctx.fillStyle = '#1e40af'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText(
      `Output: ${Math.round(result)}`,
      position.x * cellSize + (kernelSize * cellSize) / 2,
      position.y * cellSize - 15
    )
  }, [position, image])

  const handleReset = () => {
    setIsPlaying(false)
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 my-8">
      <h3 className="text-2xl font-bold mb-4">Convolution Operation Visualization</h3>

      <p className="text-gray-600 mb-6">
        Watch how a kernel slides across an image and computes the convolution at each position.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-semibold mb-3">Input Image & Kernel Position</h4>
          <canvas
            ref={canvasRef}
            width={imageSize * cellSize}
            height={imageSize * cellSize}
            className="border-2 border-gray-300 rounded-lg"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold mb-3">Sobel X Kernel (Edge Detection)</h4>
            <div className="bg-gray-100 p-4 rounded-lg inline-block">
              <table className="border-collapse">
                <tbody>
                  {kernel.map((row, i) => (
                    <tr key={i}>
                      {row.map((val, j) => (
                        <td
                          key={j}
                          className="border border-gray-400 w-12 h-12 text-center font-mono font-bold"
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Speed: {speed}ms
              </label>
              <input
                type="range"
                min="100"
                max="1000"
                step="100"
                value={speed}
                onChange={(e) => setSpeed(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <h4 className="font-semibold mb-2">Position: ({position.x}, {position.y})</h4>
              <p className="text-sm text-gray-700">
                The kernel slides across the image, computing the sum of element-wise
                products at each position. This is the fundamental operation in CNNs!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConvolutionViz
