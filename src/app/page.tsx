"use client"

import { useState, useEffect } from 'react'
import Authenticated from "./authenticated/page";
import Unauthenticated from "./unauthenticated/page";
import { setAuthStatus, getAuthStatus } from "@/auth/authUtils";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // SECURITY: Check localStorage on component mount
  // In production, this would validate JWT tokens or session cookies
  useEffect(() => {
    const authStatus = getAuthStatus();
    setIsAuthenticated(authStatus);
  }, []);

  const handleSignIn = () => {
    // SECURITY: In production, this would validate credentials and set secure session
    setIsAuthenticated(true);
    setAuthStatus(true);
  };

  const handleSignOut = () => {
    // SECURITY: In production, this would invalidate session
    setIsAuthenticated(false);
    setAuthStatus(false);
  };

  return (
    <>
      <div>
        {isAuthenticated ? 
        <>
        <Authenticated onSignOut={handleSignOut} />
        </> 
        : 
        <><Unauthenticated onSignIn={handleSignIn} />
        </>}
      </div>
    </>
  );
}
