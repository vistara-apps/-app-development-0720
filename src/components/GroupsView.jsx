import React, { useState } from 'react'
import { ArrowLeft, Search, Plus, Filter } from 'lucide-react'
import GroupCard from './GroupCard'

const GroupsView = ({ user, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('all')

  // Mock groups data
  const groups = [
    {
      groupId: 'g1',
      name: 'Social Anxiety Support',
      description: 'A safe space to share experiences and coping strategies for social anxiety.',
      topic: 'Mental Health',
      memberCount: 47,
      isPrivate: false,
      createdAt: '2024-01-15'
    },
    {
      groupId: 'g2',
      name: 'ADHD Warriors',
      description: 'Support and tips for adults navigating life with ADHD.',
      topic: 'ADHD',
      memberCount: 32,
      isPrivate: true,
      createdAt: '2024-01-20'
    },
    {
      groupId: 'g3',
      name: 'New Parent Support',
      description: 'Connect with other new parents facing similar challenges.',
      topic: 'Parenting',
      memberCount: 28,
      isPrivate: false,
      createdAt: '2024-01-25'
    },
    {
      groupId: 'g4',
      name: 'Career Transition Circle',
      description: 'Support for those navigating career changes and job stress.',
      topic: 'Career Stress',
      memberCount: 41,
      isPrivate: true,
      createdAt: '2024-02-01'
    },
    {
      groupId: 'g5',
      name: 'Mindful Monday',
      description: 'Weekly mindfulness practice and meditation discussions.',
      topic: 'Mental Health',
      memberCount: 56,
      isPrivate: false,
      createdAt: '2024-02-05'
    }
  ]

  const topics = ['all', 'Mental Health', 'ADHD', 'Parenting', 'Career Stress']
  const joinedGroups = ['g1', 'g3'] // Mock joined groups

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTopic = selectedTopic === 'all' || group.topic === selectedTopic
    return matchesSearch && matchesTopic
  })

  const handleJoinGroup = (group) => {
    alert(`${group.isPrivate ? 'Request sent to join' : 'Joined'}: ${group.name}`)
  }

  const handleViewGroup = (group) => {
    alert(`Viewing group: ${group.name}`)
  }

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
          <h1 className="text-display text-gray-800">Support Groups</h1>
          <p className="text-body text-gray-600">Find your community</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search groups..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                selectedTopic === topic
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {topic === 'all' ? 'All Topics' : topic}
            </button>
          ))}
        </div>
      </div>

      {/* Create Group Button */}
      <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">
        <div className="flex items-center justify-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create New Group</span>
        </div>
      </button>

      {/* Groups List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-heading text-gray-800">
            Available Groups ({filteredGroups.length})
          </h2>
          <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No groups found matching your criteria.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredGroups.map((group) => (
              <GroupCard
                key={group.groupId}
                group={group}
                variant="detailed"
                onJoin={handleJoinGroup}
                onView={handleViewGroup}
                isJoined={joinedGroups.includes(group.groupId)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Joined Groups Section */}
      {joinedGroups.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-heading text-gray-800">Your Groups</h2>
          <div className="space-y-3">
            {groups
              .filter(group => joinedGroups.includes(group.groupId))
              .map((group) => (
                <GroupCard
                  key={group.groupId}
                  group={group}
                  variant="compact"
                  onView={handleViewGroup}
                  isJoined={true}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default GroupsView