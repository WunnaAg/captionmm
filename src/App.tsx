import { useState } from 'react'

export default function App() {
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function checkServer() {
    setLoading(true)
    setResult('')
    setError('')

    try {
      const response = await fetch('/api/health')

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`)
      }

      const data: unknown = await response.json()

      setResult(JSON.stringify(data, null, 2))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-4xl font-bold">CaptionMM</h1>

      <button
        type="button"
        onClick={checkServer}
        disabled={loading}
        className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 disabled:cursor-default disabled:opacity-60"
      >
        {loading ? 'Checking...' : 'Check server'}
      </button>

      {result && (
        <pre className="w-full overflow-x-auto rounded-lg bg-gray-100 p-4 text-sm">{result}</pre>
      )}

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
    </main>
  )
}
