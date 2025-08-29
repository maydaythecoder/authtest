"use client"

import SignIn from '@/auth/signin'
import React, { useState } from 'react'

const Page = ({ onSignIn }: { onSignIn: () => void }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = () => {
    setIsLoading(true);
    // Call the parent callback for authentication
    onSignIn();
    // Reset loading state after a brief moment for smooth transition
    setTimeout(() => setIsLoading(false), 100);
  };

  return (
    <>


    <div className="bg-black text-green-400 font-mono min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Terminal Window */}
          <h1>Unauthenticated</h1>
        <div className="border border-green-400 rounded-lg bg-gray-900 shadow-2xl">
          {/* Terminal Header */}
          <div className="border-b border-green-400 px-4 py-2 flex items-center justify-between bg-gray-800">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-sm text-green-300">guest@terminal-ide:~$</span>
            </div>
            <div className="text-xs text-gray-400">Terminal IDE v2.1.0</div>
          </div>
          
          {/* Terminal Content */}
          <div className="p-6 space-y-4">
            {/* Welcome Message */}
            <div className="text-sm space-y-2">
              <div>
                <span className="text-gray-500">$</span> cat welcome.txt
              </div>
              <div className="text-green-300 text-lg">
                Welcome to Terminal IDE
              </div>
              <div className="text-yellow-400">
                A powerful online development environment
              </div>
              <div className="text-blue-400">
                Code, compile, and deploy from anywhere
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="border border-green-600 p-3 rounded bg-black">
                <div className="text-green-300 font-bold text-sm mb-2">[FEATURES]</div>
                <div className="text-xs space-y-1">
                  <div>• Multi-language support</div>
                  <div>• Real-time collaboration</div>
                  <div>• Cloud deployment</div>
                  <div>• Integrated debugger</div>
                </div>
              </div>
              
              <div className="border border-green-600 p-3 rounded bg-black">
                <div className="text-green-300 font-bold text-sm mb-2">[SUPPORTED_LANGUAGES]</div>
                <div className="text-xs space-y-1">
                  <div>• JavaScript/TypeScript</div>
                  <div>• Python</div>
                  <div>• Go</div>
                  <div>• Rust</div>
                </div>
              </div>
            </div>

            {/* Login Prompt */}
            <div className="border-t border-green-400 pt-4 space-y-3">
              <div className="text-sm">
                <span className="text-gray-500">$</span> auth --login
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <SignIn onSignIn={handleSignIn} isLoading={isLoading} />
                <button className="border border-green-400 bg-transparent text-green-400 px-6 py-2 rounded hover:bg-green-400 hover:text-black transition-colors font-medium text-sm">
                  {'>'} Create Account
                </button>
                <button className="border border-blue-400 bg-transparent text-blue-400 px-6 py-2 rounded hover:bg-blue-400 hover:text-black transition-colors font-medium text-sm">
                  {'>'} Try Demo
                </button>
              </div>
            </div>

            {/* Command Line */}
            <div className="mt-6 pt-4 border-t border-green-400">
              <div className="flex items-center text-sm">
                <span className="text-gray-500">guest@terminal-ide:~$</span>
                <input 
                  type="text" 
                  className="bg-transparent border-none outline-none flex-1 ml-2 text-green-400 placeholder-gray-600"
                  placeholder="Type 'help' to get started..."
                />
                <span className="text-yellow-400 animate-pulse">█</span>
              </div>
            </div>

            {/* Status Bar */}
            <div className="text-xs text-gray-500 mt-4 flex justify-between items-center">
              <div>Ready • Online • Secure</div>
              <div>{new Date().toLocaleTimeString()}</div>
            </div>
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-6 text-center text-xs text-gray-600">
          <div className="flex justify-center gap-6 flex-wrap">
            <span>• Zero setup required</span>
            <span>• Enterprise-grade security</span>
            <span>• 99.9% uptime SLA</span>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Page