import React from 'react'
import AIAvatar from './AIAvatar'

const ChatBubble = ({ message, variant = 'user', timestamp }) => {
  const isUser = variant === 'user'
  const isAI = variant === 'ai'

  const formatTime = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false
    })
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-xs lg:max-w-md ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {isAI && (
          <div className="mr-2">
            <AIAvatar variant="speaking" size="small" />
          </div>
        )}
        
        <div className={`px-4 py-2 rounded-lg ${
          isUser 
            ? 'bg-blue-500 text-white rounded-br-sm' 
            : 'bg-gray-100 text-gray-800 rounded-bl-sm'
        }`}>
          <p className="text-sm leading-relaxed">{message}</p>
          {timestamp && (
            <p className={`text-xs mt-1 ${
              isUser ? 'text-blue-100' : 'text-gray-500'
            }`}>
              {formatTime(timestamp)}
            </p>
          )}
        </div>
        
        {isUser && (
          <div className="ml-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">You</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatBubble