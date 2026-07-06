import type { ChatCompletionRequest, ChatCompletionResponse } from '../types/chat'

const API_URL =
  import.meta.env.VITE_API_URL ?? 'https://aifa-chatbot.sandpod.ir/v1/chat/completions'
const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? ''
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID ?? 'sajjad'
const SESSION_ID = import.meta.env.VITE_SESSION_ID ?? 'sajjad'
const USER_ID = import.meta.env.VITE_USER_ID ?? '123'

export async function sendPrompt(prompt: string): Promise<string> {
  const body: ChatCompletionRequest = {
    model : "assistance-model",
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${API_TOKEN}`,
      'content-type': 'application/json',
      'x-client-id': CLIENT_ID,
      'x-request-id': CLIENT_ID,
      'x-session-id': SESSION_ID,
      'x-user-id': USER_ID,
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText)
    throw new Error(errorText || `Request failed with status ${response.status}`)
  }

  const data = (await response.json()) as ChatCompletionResponse

  const content = data.choices?.[0]?.message?.content
  if (typeof content === 'string' && content.length > 0) {
    return content
  }

  throw new Error('Unexpected response format from API')
}
