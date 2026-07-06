import type { ChatMessage } from '../types/chat'
import MessageBubble from './MessageBubble'

interface MessageListProps {
  messages: ChatMessage[]
  isLoading: boolean
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isLoading && (
        <MessageBubble
          message={{ id: 'loading', role: 'assistant', content: '' }}
          isTyping
        />
      )}
    </div>
  )
}
