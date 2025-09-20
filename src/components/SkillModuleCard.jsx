import React from 'react'
import { Lock, Check, Play, Star } from 'lucide-react'

const SkillModuleCard = ({ module, variant = 'unlocked', onStart, onContinue, progress = 0 }) => {
  const isLocked = variant === 'locked'
  const isCompleted = variant === 'completed'
  const isUnlocked = variant === 'unlocked'

  return (
    <div className={`bg-white rounded-lg shadow-card border p-4 transition-all duration-200 ${
      isLocked 
        ? 'border-gray-200 opacity-60' 
        : 'border-gray-100 hover:shadow-lg hover:border-blue-200'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-gray-800 text-base">
              {module.title}
            </h3>
            {isLocked && <Lock className="w-4 h-4 text-gray-400" />}
            {isCompleted && <Check className="w-4 h-4 text-green-500" />}
          </div>
          
          <p className="text-sm text-gray-600 mb-2">
            {module.description}
          </p>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
            <span>{module.duration}</span>
            <span>{module.exercises} exercises</span>
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-500" />
              <span>{module.difficulty}</span>
            </div>
          </div>

          {/* Progress Bar */}
          {!isLocked && progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs ${
              isCompleted 
                ? 'bg-green-100 text-green-700'
                : isLocked
                ? 'bg-gray-100 text-gray-500'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {module.category}
            </span>
            {module.badge && (
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                {module.badge}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex space-x-2">
        {isLocked ? (
          <button
            disabled
            className="flex-1 px-3 py-2 bg-gray-300 text-gray-500 text-sm font-medium rounded-md cursor-not-allowed"
          >
            Complete Previous Module
          </button>
        ) : isCompleted ? (
          <button
            onClick={() => onContinue(module)}
            className="flex-1 px-3 py-2 bg-green-500 text-white text-sm font-medium rounded-md hover:bg-green-600 transition-colors"
          >
            Review Module
          </button>
        ) : progress > 0 ? (
          <button
            onClick={() => onContinue(module)}
            className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600 transition-colors"
          >
            Continue ({progress}%)
          </button>
        ) : (
          <button
            onClick={() => onStart(module)}
            className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1"
          >
            <Play className="w-4 h-4" />
            <span>Start Module</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default SkillModuleCard