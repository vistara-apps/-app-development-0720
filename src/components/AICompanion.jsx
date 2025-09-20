import React, { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Send, Heart, RefreshCw } from 'lucide-react'
import AIAvatar from './AIAvatar'
import ChatBubble from './ChatBubble'

const AICompanion = ({ user, onBack }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      message: `Hello ${user?.displayName}! I'm here to listen and support you. How are you feeling today?`,
      variant: 'ai',
      timestamp: new Date().toISOString()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [mood, setMood] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const dailyPrompts = [
    "What's one thing you're grateful for today?",
    "How would you describe your energy level right now?",
    "What's been on your mind lately?",
    "Tell me about a moment that made you smile recently.",
    "What's one small win you've had today?"
  ]

  const supportiveResponses = [
    "I hear you, and your feelings are completely valid. It takes courage to share what you're going through.",
    "Thank you for trusting me with your thoughts. You're not alone in feeling this way.",
    "It sounds like you're dealing with a lot right now. Remember, it's okay to take things one step at a time.",
    "I appreciate you opening up. Your awareness of your feelings shows real emotional intelligence.",
    "That sounds challenging. What do you think might help you feel a little better right now?"
  ]

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      message: inputMessage,
      variant: 'user',
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        message: supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)],
        variant: 'ai',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handlePromptClick = (prompt) => {
    setInputMessage(prompt)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const moodOptions = [
    { emoji: '😊', label: 'Great', color: 'green' },
    { emoji: '😌', label: 'Good', color: 'blue' },
    { emoji: '😐', label: 'Okay', color: 'yellow' },
    { emoji: '😔', label: 'Low', color: 'orange' },
    { emoji: '😢', label: 'Struggling', color: 'red' }
  ]

  return (
    <div className="flex flex-col h-screen max-h-screen animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <AIAvatar variant="caring" size="default" />
            <div>
              <h1 className="text-heading text-gray-800">AI Companion</h1>
              <p className="text-sm text-gray-600">Always here to listen</p>
            </div>
          </div>
        </div>
        <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Mood Check-in */}
      {!mood && (
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
          <h3 className="text-sm font-medium text-gray-800 mb-2">How are you feeling right now?</h3>
          <div className="flex space-x-2">
            {moodOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => setMood(option.label)}
                className="flex flex-col items-center p-2 rounded-lg hover:bg-white transition-colors"
              >
                <span className="text-2xl mb-1">{option.emoji}</span>
                <span className="text-xs text-gray-600">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg.message}
            variant={msg.variant}
            timestamp={msg.timestamp}
          />
        ))}
        
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="flex items-center space-x-2">
              <AIAvatar variant="speaking" size="small" />
              <div className="bg-gray-100 rounded-lg px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Daily Prompts */}
      {messages.length <= 2 && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Daily Prompts</h3>
          <div className="space-y-2">
            {dailyPrompts.slice(0, 2).map((prompt, index) => (
              <button
                key={index}
                onClick={() => handlePromptClick(prompt)}
                className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-2">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share what's on your mind..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows="2"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              inputMessage.trim()
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AICompanion