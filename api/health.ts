import type { IncomingMessage, ServerResponse } from 'node:http'

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  // Only report whether the key exists. Never return or log the key itself.
  const hasKey = Boolean(process.env.GEMINI_API_KEY)

  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify({ ok: true, hasKey }))
}
