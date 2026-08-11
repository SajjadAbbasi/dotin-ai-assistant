import type { ApiPayload } from '../types/mapping'

export async function sendTransactionMessage(payload: ApiPayload): Promise<Response> {
  const apiUrl = import.meta.env.VITE_AI_API_SERVICE_URL

  if (!apiUrl) {
    throw new Error(
      'VITE_AI_API_SERVICE_URL is not configured. Copy .env.example to .env and set the API URL.',
    )
  }

  return fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })
}
