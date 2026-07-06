import { useCallback, useState } from 'react'
import { sendPrompt } from '../api/chatService'
import type { ChatMessage } from '../types/chat'
import ChatInput from './ChatInput'
import MessageList from './MessageList'

function createId(): string {
  return crypto.randomUUID()
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSend = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setError(null)

    try {
      const answer = await sendPrompt(trimmed)
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: answer,
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }, [isLoading])

  return (
    <div className="chat">
      <header className="chat-header">
        <h1>AI Assistant</h1>
      </header>

      <main className="chat-main">
        {messages.length === 0 && !isLoading ? (
          <div className="chat-empty">
            <p>How can I help you today?</p>
          </div>
        ) : (
          <MessageList messages={messages} isLoading={isLoading} />
        )}

        {error && (
          <div className="chat-error" role="alert">
            {error}
          </div>
        )}
      </main>

      <footer className="chat-footer">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </footer>
    </div>
  )
}
