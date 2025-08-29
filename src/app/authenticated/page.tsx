"use client"

import React from 'react'
import SignOut from '@/auth/signout'

const page = ({ onSignOut }: { onSignOut: () => void }) => {
  return (
    <>
    
    <div>
        <div className="bg-black text-green-400 font-mono min-h-screen p-4">
          <div className="max-w-6xl mx-auto">
            {/* Terminal Header */}        <h1>Authenticated</h1>
            <div className="border border-green-400 rounded-t-lg bg-gray-900 px-4 py-2 flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-sm">admin@dashboard:~$</span>
            </div>
            
            {/* Terminal Content */}
            <div className="border-x border-b border-green-400 rounded-b-lg bg-black p-6 space-y-6">
              {/* Welcome Message */}
              <div className="text-sm">
                <span className="text-gray-500">$</span> whoami
                <br />
                <span>administrator</span>
                <br />
                <span className="text-gray-500">$</span> date
                <br />
                <span>{new Date().toLocaleString()}</span>
                <br />
                <span className="text-yellow-400 animate-pulse">█</span>
              </div>

              {/* Dashboard Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                {/* System Status */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[SYSTEM_STATUS]</h3>
                  <div className="text-xs space-y-1">
                    <div>CPU: <span className="text-yellow-400">23%</span></div>
                    <div>RAM: <span className="text-yellow-400">67%</span></div>
                    <div>DISK: <span className="text-yellow-400">45%</span></div>
                    <div>UPTIME: <span className="text-green-300">99.9%</span></div>
                  </div>
                </div>

                {/* Active Users */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[ACTIVE_USERS]</h3>
                  <div className="text-xs space-y-1">
                    <div>ONLINE: <span className="text-green-300">1,247</span></div>
                    <div>TODAY: <span className="text-yellow-400">3,891</span></div>
                    <div>THIS_WEEK: <span className="text-yellow-400">27,103</span></div>
                    <div>GROWTH: <span className="text-green-300">+12.3%</span></div>
                  </div>
                </div>

                {/* Security Log */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[SECURITY_LOG]</h3>
                  <div className="text-xs space-y-1">
                    <div className="text-green-300">✓ ALL_SYSTEMS_SECURE</div>
                    <div className="text-yellow-400">⚠ 3_FAILED_LOGINS</div>
                    <div className="text-green-300">✓ FIREWALL_ACTIVE</div>
                    <div className="text-green-300">✓ SSL_VALID</div>
                  </div>
                </div>

                {/* Database Stats */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[DATABASE]</h3>
                  <div className="text-xs space-y-1">
                    <div>CONNECTIONS: <span className="text-yellow-400">127/200</span></div>
                    <div>QUERIES/SEC: <span className="text-green-300">1,834</span></div>
                    <div>SLOW_QUERIES: <span className="text-red-400">3</span></div>
                    <div>BACKUP: <span className="text-green-300">OK</span></div>
                  </div>
                </div>

                {/* API Endpoints */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[API_STATUS]</h3>
                  <div className="text-xs space-y-1">
                    <div>/auth: <span className="text-green-300">200ms</span></div>
                    <div>/users: <span className="text-green-300">145ms</span></div>
                    <div>/data: <span className="text-yellow-400">387ms</span></div>
                    <div>/health: <span className="text-green-300">OK</span></div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="border border-green-400 p-4 rounded bg-gray-900">
                  <h3 className="text-green-300 mb-2 font-bold">[QUICK_ACTIONS]</h3>
                  <div className="text-xs space-y-2">
                    <button className="block w-full text-left hover:bg-green-400 hover:text-black px-2 py-1 transition-colors">
                      {'>'} restart_services
                    </button>
                    <button className="block w-full text-left hover:bg-green-400 hover:text-black px-2 py-1 transition-colors">
                      {'>'} view_logs
                    </button>
                    <button className="block w-full text-left hover:bg-green-400 hover:text-black px-2 py-1 transition-colors">
                      {'>'} backup_database
                    </button>
                    <button className="block w-full text-left hover:bg-green-400 hover:text-black px-2 py-1 transition-colors">
                      {'>'} user_management
                    </button>
                  </div>
                </div>
              </div>

              {/* Command Line */}
              <div className="mt-8 pt-4 border-t border-green-400">
                <div className="flex items-center text-sm">
                  <span className="text-gray-500">admin@dashboard:~$</span>
                  <input 
                    type="text" 
                    className="bg-transparent border-none outline-none flex-1 ml-2 text-green-400"
                    placeholder="Type command..."
                  />
                  <span className="text-yellow-400 animate-pulse">█</span>
                </div>
              </div>

              {/* Sign Out Section */}
              <div className="mt-8 pt-4 border-t border-green-400 flex justify-end">
                <SignOut onSignOut={onSignOut} />
              </div>
            </div>
          </div>
        </div>
    </div>
    </>
  )
}

export default page