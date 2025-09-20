import React, { useState } from 'react'
import { ArrowLeft, Trophy, Target, BookOpen } from 'lucide-react'
import SkillModuleCard from './SkillModuleCard'

const SkillBuilding = ({ user, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  // Mock skill modules data
  const modules = [
    {
      moduleId: 'm1',
      title: 'Starting Conversations',
      description: 'Learn effective techniques for initiating conversations in various social settings.',
      category: 'Communication',
      difficulty: 'Beginner',
      duration: '15 min',
      exercises: 5,
      badge: 'Popular',
      progress: 0
    },
    {
      moduleId: 'm2',
      title: 'Active Listening Skills',
      description: 'Master the art of truly hearing and understanding others.',
      category: 'Communication',
      difficulty: 'Beginner',
      duration: '20 min',
      exercises: 7,
      progress: 75
    },
    {
      moduleId: 'm3',
      title: 'Managing Social Anxiety',
      description: 'Practical strategies for feeling more confident in social situations.',
      category: 'Confidence',
      difficulty: 'Intermediate',
      duration: '25 min',
      exercises: 8,
      progress: 0
    },
    {
      moduleId: 'm4',
      title: 'Reading Body Language',
      description: 'Understand non-verbal cues and improve your social awareness.',
      category: 'Awareness',
      difficulty: 'Intermediate',
      duration: '30 min',
      exercises: 10,
      progress: 0,
      isLocked: true
    },
    {
      moduleId: 'm5',
      title: 'Building Empathy',
      description: 'Develop deeper understanding and connection with others.',
      category: 'Empathy',
      difficulty: 'Beginner',
      duration: '18 min',
      exercises: 6,
      progress: 100
    },
    {
      moduleId: 'm6',
      title: 'Handling Conflict',
      description: 'Navigate disagreements and difficult conversations with grace.',
      category: 'Communication',
      difficulty: 'Advanced',
      duration: '35 min',
      exercises: 12,
      progress: 0,
      isLocked: true
    }
  ]

  const categories = ['all', 'Communication', 'Confidence', 'Awareness', 'Empathy']
  
  const getModuleVariant = (module) => {
    if (module.isLocked) return 'locked'
    if (module.progress === 100) return 'completed'
    return 'unlocked'
  }

  const filteredModules = modules.filter(module => 
    selectedCategory === 'all' || module.category === selectedCategory
  )

  const handleStartModule = (module) => {
    alert(`Starting module: ${module.title}`)
  }

  const handleContinueModule = (module) => {
    alert(`Continuing module: ${module.title}`)
  }

  const completedModules = modules.filter(m => m.progress === 100).length
  const totalModules = modules.length
  const averageProgress = modules.reduce((acc, m) => acc + m.progress, 0) / modules.length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-display text-gray-800">Skill Building</h1>
          <p className="text-body text-gray-600">Build confidence through practice</p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center mb-1">
              <Trophy className="w-5 h-5 text-yellow-600 mr-1" />
              <span className="text-lg font-semibold text-blue-700">{completedModules}</span>
            </div>
            <div className="text-xs text-blue-600">Completed</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-1">
              <Target className="w-5 h-5 text-purple-600 mr-1" />
              <span className="text-lg font-semibold text-purple-700">{Math.round(averageProgress)}%</span>
            </div>
            <div className="text-xs text-purple-600">Progress</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-1">
              <BookOpen className="w-5 h-5 text-green-600 mr-1" />
              <span className="text-lg font-semibold text-green-700">{totalModules}</span>
            </div>
            <div className="text-xs text-green-600">Total Modules</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-4">
        <h2 className="text-heading text-gray-800">Choose Your Focus</h2>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Skills' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Learning Path */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-heading text-gray-800">
            Learning Path ({filteredModules.length} modules)
          </h2>
        </div>

        {filteredModules.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No modules found in this category.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredModules.map((module) => (
              <SkillModuleCard
                key={module.moduleId}
                module={module}
                variant={getModuleVariant(module)}
                progress={module.progress}
                onStart={handleStartModule}
                onContinue={handleContinueModule}
              />
            ))}
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="bg-white rounded-lg shadow-card p-4 border border-gray-100">
        <h3 className="text-heading text-gray-800 mb-3">💡 Learning Tips</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p>• Practice one skill at a time for better retention</p>
          <p>• Apply what you learn in real conversations</p>
          <p>• Don't rush - progress at your own pace</p>
          <p>• Use the AI companion to practice new skills</p>
        </div>
      </div>
    </div>
  )
}

export default SkillBuilding