"use client"

import { useState, useEffect } from 'react'
import Authenticated from "./authenticated/page";
import Unauthenticated from "./unauthenticated/page";
import SignIn from "@/auth/signin";
import SignOut from "@/auth/signout";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // SECURITY: Check localStorage on component mount
  // In production, this would validate JWT tokens or session cookies
  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(authStatus);
  }, []);

  const handleSignIn = () => {
    // SECURITY: In production, this would validate credentials and set secure session
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleSignOut = () => {
    // SECURITY: In production, this would invalidate session
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  return (
    <>
      <div>
        {isAuthenticated ? <SignOut onSignOut={handleSignOut} /> : <SignIn onSignIn={handleSignIn} />}
        {isAuthenticated ? <Authenticated /> : <Unauthenticated />}
      </div>
    </>
  );
}
