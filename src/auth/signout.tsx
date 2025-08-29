"use client"

import React from 'react'

interface SignOutProps {
  onSignOut: () => void;
}

const SignOut = ({ onSignOut }: SignOutProps) => {
  const handleSignOut = () => {
    // SECURITY: In production, this would invalidate session
    // For demo purposes, calling the parent callback
    // TODO: Replace with proper OAuth2/JWT flow with secure token storage
    onSignOut();
  };

  return (
    <button 
      onClick={handleSignOut}
      className="border border-red  -400 bg-red-400 text-black px-6 py-2 rounded hover:bg-red-300 transition-colors font-medium text-sm"
    >
      {'>'} Sign Out
    </button>
  )
}

export default SignOut