import React from 'react'
import { setAuthenticated } from './main';

const SignOut = () => {
  const handleSignOut = () => {
    // SECURITY: In production, this would invalidate session
    // For demo purposes, directly updating the auth state
    // TODO: Replace with proper OAuth2/JWT flow with secure token storage
    setAuthenticated(false);
    window.location.reload(); // Force re-render to show authenticated state
  };
  return (
    <button 
      onClick={handleSignOut}
      className="border border-green-400 bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300 transition-colors font-medium text-sm"
    >
      {'>'} Sign Out
    </button>
  )
}

export default SignOut