"use client"

import React from 'react'

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="bg-black text-white min-h-screen">
      {children}
    </div>
  )
}

export default AuthLayout
