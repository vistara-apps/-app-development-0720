import React from 'react'
import { MessageCircle, Heart, Sparkles } from 'lucide-react'

const AIAvatar = ({ variant = 'idle', size = 'default' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  const iconSizes = {
    small: 'w-4 h-4',
    default: 'w-6 h-6',
    large: 'w-8 h-8'
  }

  const getIcon = () => {
    switch (variant) {
      case 'speaking':
        return <Sparkles className={`${iconSizes[size]} text-white animate-pulse`} />
      case 'caring':
        return <Heart className={`${iconSizes[size]} text-white`} />
      default:
        return <MessageCircle className={`${iconSizes[size]} text-white`} />
    }
  }

  const getGradient = () => {
    switch (variant) {
      case 'speaking':
        return 'bg-gradient-to-br from-purple-500 to-pink-500 animate-pulse-gentle'
      case 'caring':
        return 'bg-gradient-to-br from-green-500 to-blue-500'
      default:
        return 'bg-gradient-to-br from-blue-500 to-purple-500'
    }
  }

  return (
    <div className={`${sizeClasses[size]} ${getGradient()} rounded-full flex items-center justify-center shadow-lg`}>
      {getIcon()}
    </div>
  )
}

export default AIAvatar