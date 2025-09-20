import React from 'react'
import { Users, Calendar, MessageCircle, BookOpen, Bell, User } from 'lucide-react'

const Dashboard = ({ user, onNavigate }) => {
  const features = [
    {
      id: 'groups',
      title: 'Support Groups',
      description: 'Join peer support communities',
      icon: Users,
      color: 'bg-blue-500',
      stats: '12 groups available'
    },
    {
      id: 'activities',
      title: 'Activities',
      description: 'Find people for shared interests',
      icon: Calendar,
      color: 'bg-purple-500',
      stats: '8 activities today'
    },
    {
      id: 'ai-companion',
      title: 'AI Companion',
      description: 'Daily check-ins and support',
      icon: MessageCircle,
      color: 'bg-green-500',
      stats: 'Ready to chat'
    },
    {
      id: 'skill-building',
      title: 'Skill Building',
      description: 'Build social confidence',
      icon: BookOpen,
      color: 'bg-orange-500',
      stats: '4 modules'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-gray-800">
            Welcome back, {user?.displayName}!
          </h1>
          <p className="text-body text-gray-600">
            How are you feeling today?
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-blue-700">3</div>
            <div className="text-xs text-blue-600">Groups Joined</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-purple-700">5</div>
            <div className="text-xs text-purple-600">Activities</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-green-700">7</div>
            <div className="text-xs text-green-600">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="space-y-4">
        <h2 className="text-heading text-gray-800">Explore Features</h2>
        <div className="grid gap-4">
          {features.map((feature) => {
            const IconComponent = feature.icon
            return (
              <button
                key={feature.id}
                onClick={() => onNavigate(feature.id)}
                className="w-full p-4 bg-white rounded-lg shadow-card border border-gray-100 hover:shadow-lg transition-all duration-200 text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-heading text-gray-800 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-1">
                      {feature.description}
                    </p>
                    <p className="text-xs text-gray-500">
                      {feature.stats}
                    </p>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                    →
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-card p-4 border border-gray-100">
        <h3 className="text-heading text-gray-800 mb-3">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">Completed daily check-in with AI companion</span>
            <span className="text-gray-400 ml-auto">2h ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">Joined "Social Anxiety Support" group</span>
            <span className="text-gray-400 ml-auto">1d ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-gray-600">Signed up for "Virtual Coffee Chat"</span>
            <span className="text-gray-400 ml-auto">2d ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard