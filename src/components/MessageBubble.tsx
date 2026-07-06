import type { ChatMessage } from '../types/chat'

interface MessageBubbleProps {
  message: ChatMessage
  isTyping?: boolean
}

export default function MessageBubble({ message, isTyping = false }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`message-row ${isUser ? 'message-row--user' : 'message-row--assistant'}`}>
      <div className="message-avatar" aria-hidden="true">
        {isUser ? 'You' : 'AI'}
      </div>
      <div className={`message-bubble ${isUser ? 'message-bubble--user' : 'message-bubble--assistant'}`}>
        {isTyping ? (
          <span className="typing-indicator">
            <span />
            <span />
            <span />
          </span>
        ) : (
          <p>{message.content}</p>
        )}
      </div>
    </div>
  )
}
