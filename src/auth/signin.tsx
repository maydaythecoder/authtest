"use client"

import React from 'react'

interface SignInProps {
  onSignIn: () => void;
  isLoading?: boolean;
}

const SignIn = ({ onSignIn, isLoading = false }: SignInProps) => {
  const handleSignIn = () => {
    // SECURITY: In production, this would validate credentials and set secure session
    // For demo purposes, calling the parent callback
    // TODO: Replace with proper OAuth2/JWT flow with secure token storage
    if (!isLoading) {
      onSignIn();
    }
  };

  return (
    <button 
      onClick={handleSignIn}
      disabled={isLoading}
      className={`border border-green-400 px-6 py-2 rounded transition-all font-medium text-sm ${
        isLoading 
          ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
          : 'bg-green-400 text-black hover:bg-green-300'
      }`}
    >
      {isLoading ? 'Signing In...' : '> Sign In'}
    </button>
  )
}

export default SignIn