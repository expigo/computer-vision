import { useState } from 'react'
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react'
import confetti from 'canvas-confetti'

const Quiz = ({ questions, title = 'Quiz' }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  const handleSelectAnswer = (questionIndex, optionIndex) => {
    if (showResults) return

    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: optionIndex
    })
  }

  const handleSubmit = () => {
    let correctCount = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++
      }
    })

    setScore(correctCount)
    setShowResults(true)

    const percentage = (correctCount / questions.length) * 100
    if (percentage >= 70) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
    }
  }

  const handleReset = () => {
    setSelectedAnswers({})
    setShowResults(false)
    setScore(0)
  }

  const percentage = showResults ? Math.round((score / questions.length) * 100) : 0

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 my-8">
      <h3 className="text-2xl font-bold mb-6 text-gray-900">{title}</h3>

      <div className="space-y-6">
        {questions.map((question, qIndex) => (
          <div key={qIndex} className="border-b border-gray-200 pb-6 last:border-b-0">
            <h4 className="text-lg font-semibold mb-4 text-gray-800">
              {qIndex + 1}. {question.question}
            </h4>

            <div className="space-y-2">
              {question.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === oIndex
                const isCorrect = question.correctAnswer === oIndex
                const showCorrect = showResults && isCorrect
                const showIncorrect = showResults && isSelected && !isCorrect

                return (
                  <button
                    key={oIndex}
                    onClick={() => handleSelectAnswer(qIndex, oIndex)}
                    disabled={showResults}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 bg-gray-50 hover:border-primary-300'
                    } ${showResults ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={showCorrect || showIncorrect ? 'font-semibold' : ''}>
                        {option}
                      </span>
                      {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                      {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                    </div>
                  </button>
                )
              })}
            </div>

            {showResults && question.explanation && (
              <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Explanation:</strong> {question.explanation}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        {!showResults ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length !== questions.length}
            className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Submit Quiz
          </button>
        ) : (
          <>
            <div className="flex items-center space-x-4">
              <div className={`text-2xl font-bold ${percentage >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                Score: {score}/{questions.length} ({percentage}%)
              </div>
              <div className="text-gray-600">
                {percentage >= 90
                  ? 'Excellent! 🎉'
                  : percentage >= 70
                  ? 'Great job! 👏'
                  : 'Keep learning! 📚'}
              </div>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Quiz
