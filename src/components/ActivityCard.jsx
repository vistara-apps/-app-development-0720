import React from 'react'
import { Calendar, Clock, Users, MapPin } from 'lucide-react'

const ActivityCard = ({ activity, variant = 'default', onJoin, onView, isJoined = false }) => {
  const isUpcoming = variant === 'upcoming'
  const isPast = variant === 'past'

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`bg-white rounded-lg shadow-card border border-gray-100 hover:shadow-lg transition-all duration-200 p-4 ${
      isPast ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 text-base mb-1">
            {activity.name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            {activity.description}
          </p>
          
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(activity.dateTime)}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>{activity.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <Users className="w-3 h-3" />
              <span>{activity.participants.length}/{activity.maxParticipants} participants</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-2">
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
              {activity.category}
            </span>
            {activity.skillLevel && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                {activity.skillLevel}
              </span>
            )}
          </div>
        </div>
      </div>

      {!isPast && (
        <div className="flex space-x-2">
          {!isJoined ? (
            <button
              onClick={() => onJoin(activity)}
              className="flex-1 px-3 py-2 bg-purple-500 text-white text-sm font-medium rounded-md hover:bg-purple-600 transition-colors"
              disabled={activity.participants.length >= activity.maxParticipants}
            >
              {activity.participants.length >= activity.maxParticipants ? 'Full' : 'Join Activity'}
            </button>
          ) : (
            <button
              onClick={() => onView(activity)}
              className="flex-1 px-3 py-2 bg-green-500 text-white text-sm font-medium rounded-md hover:bg-green-600 transition-colors"
            >
              View Details
            </button>
          )}
          <button
            onClick={() => onView(activity)}
            className="px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:border-purple-500 hover:text-purple-600 transition-colors"
          >
            Details
          </button>
        </div>
      )}

      {isPast && (
        <div className="border-t border-gray-100 pt-2 mt-2">
          <span className="text-xs text-gray-500">Completed</span>
        </div>
      )}
    </div>
  )
}

export default ActivityCard