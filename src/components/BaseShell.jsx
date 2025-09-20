import React from 'react'

const BaseShell = ({ children }) => {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-card">
      <div className="px-4 py-6">
        {children}
      </div>
    </div>
  )
}

export default BaseShell