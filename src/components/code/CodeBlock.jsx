import { useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Copy, Check } from 'lucide-react'

const CodeBlock = ({ code, language = 'python', title = '' }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-6 rounded-lg overflow-hidden shadow-lg">
      {title && (
        <div className="bg-gray-800 px-4 py-2 flex justify-between items-center">
          <span className="text-gray-300 font-mono text-sm">{title}</span>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors px-3 py-1 rounded hover:bg-gray-700"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span className="text-sm">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span className="text-sm">Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          borderRadius: title ? '0' : '0.5rem',
          fontSize: '0.9rem'
        }}
        showLineNumbers
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}

export default CodeBlock
