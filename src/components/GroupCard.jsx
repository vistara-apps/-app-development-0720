import React from 'react'
import { Users, Lock, Globe } from 'lucide-react'

const GroupCard = ({ group, variant = 'default', onJoin, onView, isJoined = false }) => {
  const isCompact = variant === 'compact'

  return (
    <div className={`bg-white rounded-lg shadow-card border border-gray-100 hover:shadow-lg transition-all duration-200 ${
      isCompact ? 'p-3' : 'p-4'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className={`font-semibold text-gray-800 ${isCompact ? 'text-sm' : 'text-base'}`}>
              {group.name}
            </h3>
            {group.isPrivate ? (
              <Lock className="w-4 h-4 text-gray-500" />
            ) : (
              <Globe className="w-4 h-4 text-green-500" />
            )}
          </div>
          
          {!isCompact && (
            <p className="text-sm text-gray-600 mb-2">
              {group.description}
            </p>
          )}
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{group.memberCount} members</span>
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
              {group.topic}
            </span>
          </div>
        </div>
      </div>

      <div className="flex space-x-2">
        {!isJoined ? (
          <button
            onClick={() => onJoin(group)}
            className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600 transition-colors"
          >
            {group.isPrivate ? 'Request to Join' : 'Join Group'}
          </button>
        ) : (
          <button
            onClick={() => onView(group)}
            className="flex-1 px-3 py-2 bg-green-500 text-white text-sm font-medium rounded-md hover:bg-green-600 transition-colors"
          >
            View Group
          </button>
        )}
        <button
          onClick={() => onView(group)}
          className="px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:border-blue-500 hover:text-blue-600 transition-colors"
        >
          Preview
        </button>
      </div>
    </div>
  )
}

export default GroupCard