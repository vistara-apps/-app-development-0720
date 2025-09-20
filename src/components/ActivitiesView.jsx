import React, { useState } from 'react'
import { ArrowLeft, Search, Plus, Calendar } from 'lucide-react'
import ActivityCard from './ActivityCard'

const ActivitiesView = ({ user, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('upcoming') // upcoming, past, joined

  // Mock activities data
  const activities = [
    {
      activityId: 'a1',
      name: 'Virtual Coffee Chat',
      description: 'Casual conversation over coffee in a relaxed virtual setting.',
      category: 'Social',
      dateTime: '2024-01-25T10:00:00',
      location: 'Zoom Room',
      creatorId: 'user1',
      participants: ['user1', 'user2'],
      maxParticipants: 6,
      skillLevel: 'Beginner'
    },
    {
      activityId: 'a2',
      name: 'Mindfulness Meditation',
      description: 'Guided meditation session for stress relief and mental clarity.',
      category: 'Wellness',
      dateTime: '2024-01-25T18:00:00',
      location: 'Virtual Space',
      creatorId: 'user3',
      participants: ['user3', 'user4', 'user5'],
      maxParticipants: 8,
      skillLevel: 'All Levels'
    },
    {
      activityId: 'a3',
      name: 'Book Club Discussion',
      description: 'Monthly discussion of "The Body Keeps the Score" by Bessel van der Kolk.',
      category: 'Learning',
      dateTime: '2024-01-27T19:00:00',
      location: 'Discord Server',
      creatorId: 'user6',
      participants: ['user6', 'user7'],
      maxParticipants: 10,
      skillLevel: 'Intermediate'
    },
    {
      activityId: 'a4',
      name: 'Cooking Together',
      description: 'Cook a simple, healthy meal while chatting with others.',
      category: 'Creative',
      dateTime: '2024-01-28T17:00:00',
      location: 'Your Kitchen',
      creatorId: 'user8',
      participants: ['user8'],
      maxParticipants: 4,
      skillLevel: 'Beginner'
    },
    {
      activityId: 'a5',
      name: 'Social Skills Workshop',
      description: 'Practice conversation skills in a supportive environment.',
      category: 'Skill Building',
      dateTime: '2024-01-30T16:00:00',
      location: 'Virtual Workshop',
      creatorId: 'user9',
      participants: ['user9', 'user10', 'user11'],
      maxParticipants: 6,
      skillLevel: 'All Levels'
    }
  ]

  const pastActivities = [
    {
      activityId: 'a6',
      name: 'Art Therapy Session',
      description: 'Express emotions through creative art exercises.',
      category: 'Creative',
      dateTime: '2024-01-20T15:00:00',
      location: 'Virtual Studio',
      creatorId: 'user12',
      participants: ['user12', 'user13', 'user14'],
      maxParticipants: 5,
      skillLevel: 'All Levels'
    }
  ]

  const categories = ['all', 'Social', 'Wellness', 'Learning', 'Creative', 'Skill Building']
  const joinedActivities = ['a1', 'a3'] // Mock joined activities

  const getFilteredActivities = () => {
    let activitiesToShow = viewMode === 'past' ? pastActivities : activities
    
    if (viewMode === 'joined') {
      activitiesToShow = activities.filter(activity => joinedActivities.includes(activity.activityId))
    }

    return activitiesToShow.filter(activity => {
      const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           activity.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }

  const handleJoinActivity = (activity) => {
    alert(`Joined activity: ${activity.name}`)
  }

  const handleViewActivity = (activity) => {
    alert(`Viewing activity: ${activity.name}`)
  }

  const filteredActivities = getFilteredActivities()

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
          <h1 className="text-display text-gray-800">Activities</h1>
          <p className="text-body text-gray-600">Connect through shared interests</p>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
        {[
          { id: 'upcoming', label: 'Upcoming' },
          { id: 'joined', label: 'My Activities' },
          { id: 'past', label: 'Past' }
        ].map((mode) => (
          <button
            key={mode.id}
            onClick={() => setViewMode(mode.id)}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              viewMode === mode.id
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search activities..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Create Activity Button */}
      {viewMode === 'upcoming' && (
        <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-600 transition-colors">
          <div className="flex items-center justify-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Create New Activity</span>
          </div>
        </button>
      )}

      {/* Activities List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-heading text-gray-800">
            {viewMode === 'upcoming' && `Upcoming Activities (${filteredActivities.length})`}
            {viewMode === 'joined' && `Your Activities (${filteredActivities.length})`}
            {viewMode === 'past' && `Past Activities (${filteredActivities.length})`}
          </h2>
          <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800">
            <Calendar className="w-4 h-4" />
            <span>Calendar</span>
          </button>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No activities found matching your criteria.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity.activityId}
                activity={activity}
                variant={viewMode}
                onJoin={handleJoinActivity}
                onView={handleViewActivity}
                isJoined={joinedActivities.includes(activity.activityId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ActivitiesView