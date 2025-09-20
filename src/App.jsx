import React, { useState } from 'react'
import BaseShell from './components/BaseShell'
import OnboardingFlow from './components/OnboardingFlow'
import Dashboard from './components/Dashboard'
import GroupsView from './components/GroupsView'
import ActivitiesView from './components/ActivitiesView'
import AICompanion from './components/AICompanion'
import SkillBuilding from './components/SkillBuilding'
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [currentView, setCurrentView] = useState('onboarding')

  const handleUserOnboarded = (userData) => {
    setCurrentUser(userData)
    setCurrentView('dashboard')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingFlow onComplete={handleUserOnboarded} />
      case 'dashboard':
        return <Dashboard user={currentUser} onNavigate={setCurrentView} />
      case 'groups':
        return <GroupsView user={currentUser} onBack={() => setCurrentView('dashboard')} />
      case 'activities':
        return <ActivitiesView user={currentUser} onBack={() => setCurrentView('dashboard')} />
      case 'ai-companion':
        return <AICompanion user={currentUser} onBack={() => setCurrentView('dashboard')} />
      case 'skill-building':
        return <SkillBuilding user={currentUser} onBack={() => setCurrentView('dashboard')} />
      default:
        return <Dashboard user={currentUser} onNavigate={setCurrentView} />
    }
  }

  return (
    <div className="min-h-screen gradient-bg">
      <BaseShell>
        {renderCurrentView()}
      </BaseShell>
    </div>
  )
}

export default App