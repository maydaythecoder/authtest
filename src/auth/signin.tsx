"use client"

import React from 'react'

interface SignInProps {
  onSignIn: () => void;
}

const SignIn = ({ onSignIn }: SignInProps) => {
  const handleSignIn = () => {
    // SECURITY: In production, this would validate credentials and set secure session
    // For demo purposes, calling the parent callback
    // TODO: Replace with proper OAuth2/JWT flow with secure token storage
    onSignIn();
  };

  return (
    <button 
      onClick={handleSignIn}
      className="border border-green-400 bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300 transition-colors font-medium text-sm"
    >
      {'>'} Sign In
    </button>
  )
}

export default SignIn