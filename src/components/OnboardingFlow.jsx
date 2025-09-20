import React, { useState } from 'react'
import { Users, Heart, Sparkles } from 'lucide-react'

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(0)
  const [userData, setUserData] = useState({
    displayName: '',
    bio: '',
    interests: [],
    farcasterId: '@user' + Math.floor(Math.random() * 1000)
  })

  const interests = [
    'Mental Health', 'Social Anxiety', 'Depression Support',
    'ADHD', 'Career Stress', 'Relationship Issues',
    'Grief & Loss', 'Addiction Recovery', 'Parenting',
    'LGBTQ+ Support', 'Chronic Illness', 'Social Skills'
  ]

  const handleInterestToggle = (interest) => {
    setUserData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleNext = () => {
    if (step === 2) {
      onComplete({
        ...userData,
        userId: 'user_' + Date.now(),
        joinedGroups: [],
        activeSessions: []
      })
    } else {
      setStep(step + 1)
    }
  }

  const steps = [
    {
      title: "Welcome to EchoSphere",
      content: (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-display text-gray-800 mb-4">Find your people, share your journey</h2>
            <p className="text-body text-gray-600">
              Connect with supportive communities, engage in meaningful activities, and grow with AI-powered guidance.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
              <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Support Groups</p>
            </div>
            <div className="text-center">
              <Heart className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Activities</p>
            </div>
            <div className="text-center">
              <Sparkles className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">AI Companion</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Tell us about yourself",
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Name
            </label>
            <input
              type="text"
              value={userData.displayName}
              onChange={(e) => setUserData(prev => ({ ...prev, displayName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="How would you like to be called?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bio (Optional)
            </label>
            <textarea
              value={userData.bio}
              onChange={(e) => setUserData(prev => ({ ...prev, bio: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Share a bit about yourself..."
            />
          </div>
          <div className="text-sm text-gray-500">
            Farcaster ID: {userData.farcasterId}
          </div>
        </div>
      )
    },
    {
      title: "Choose your interests",
      content: (
        <div className="space-y-4">
          <p className="text-body text-gray-600">
            Select topics you'd like to explore or get support with:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {interests.map((interest) => (
              <button
                key={interest}
                onClick={() => handleInterestToggle(interest)}
                className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                  userData.interests.includes(interest)
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500">
            Selected: {userData.interests.length} interests
          </p>
        </div>
      )
    }
  ]

  const canProceed = () => {
    switch (step) {
      case 0: return true
      case 1: return userData.displayName.trim().length > 0
      case 2: return userData.interests.length > 0
      default: return false
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <div className="flex space-x-2 justify-center mb-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= step ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        <h1 className="text-heading text-gray-800 mb-2">
          {steps[step].title}
        </h1>
      </div>

      <div className="min-h-96">
        {steps[step].content}
      </div>

      <div className="flex justify-between">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Back
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ml-auto ${
            canProceed()
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {step === 2 ? 'Start Connecting' : 'Next'}
        </button>
      </div>
    </div>
  )
}

export default OnboardingFlow