import { useState } from 'react'
import { User, Bell, Shield, CreditCard, Twitter, Download, HelpCircle, LogOut } from 'lucide-react'

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState('account')

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'twitter', label: 'Twitter Integration', icon: Twitter },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'data', label: 'Data Export', icon: Download },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64">
          <h1 className="text-2xl font-bold text-charcoal mb-6">Settings</h1>
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? 'bg-denim text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{section.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {activeSection === 'account' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Account Settings</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue="john.doe@example.com"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Time Zone
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option>UTC-08:00 Pacific Time</option>
                      <option>UTC-05:00 Eastern Time</option>
                      <option>UTC+00:00 GMT</option>
                      <option>UTC+01:00 Central European Time</option>
                    </select>
                  </div>

                  <div className="pt-4">
                    <button className="px-4 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors font-medium">
                      Save Changes
                    </button>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-charcoal mb-4">Danger Zone</h3>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'twitter' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Twitter Integration</h2>
                
                <div className="bg-aqua-light rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-charcoal">@johndoe</p>
                      <p className="text-sm text-gray-600">Connected on January 1, 2025</p>
                    </div>
                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      Disconnect
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Permissions</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm text-gray-600">Read timeline and lists</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm text-gray-600">Access profile information</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm text-gray-600">Post on your behalf</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Sync Settings</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                      Sync Frequency
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option>Every hour</option>
                      <option>Every 6 hours</option>
                      <option>Daily</option>
                      <option>Manually</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Notification Preferences</h2>
                
                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Email Notifications</h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Daily Scout Report Ready</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Weekly Summary</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Trending Topics Alert</span>
                      <input type="checkbox" className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Account Updates</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Push Notifications</h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Video Generation Complete</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Breaking News in Your Feed</span>
                      <input type="checkbox" className="rounded" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'subscription' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Subscription & Billing</h2>
                
                <div className="bg-gradient-to-r from-denim to-aqua rounded-lg p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">Pro Plan</h3>
                  <p className="text-sm opacity-90 mb-4">Unlimited Scout videos and all premium features</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold">$19.99/month</p>
                    <button className="px-4 py-2 bg-white text-denim rounded-lg hover:bg-gray-100 transition-colors font-medium">
                      Manage Plan
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Billing Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Payment Method</p>
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className="text-sm text-gray-600">Expires 12/2025</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Usage This Month</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Scout Videos Generated</span>
                      <span className="font-medium">24 / Unlimited</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Storage Used</span>
                      <span className="font-medium">2.4 GB / 50 GB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">API Calls</span>
                      <span className="font-medium">1,245 / Unlimited</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Privacy & Security</h2>
                
                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Privacy Settings</h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Make my Scout videos private</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Hide profile from search</span>
                      <input type="checkbox" className="rounded" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Share analytics with TrendScout</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-charcoal">Security</h3>
                  <div className="space-y-3">
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <p className="font-medium text-sm">Two-Factor Authentication</p>
                      <p className="text-xs text-gray-600">Not enabled</p>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <p className="font-medium text-sm">Change Password</p>
                      <p className="text-xs text-gray-600">Last changed 30 days ago</p>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <p className="font-medium text-sm">Active Sessions</p>
                      <p className="text-xs text-gray-600">2 devices logged in</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'data' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-charcoal mb-4">Data Export</h2>
                
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Download your TrendScout data including Scout videos, preferences, and account information.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium text-charcoal mb-2">Scout Videos</h3>
                      <p className="text-sm text-gray-600 mb-3">All your generated Scout videos</p>
                      <button className="px-4 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors text-sm font-medium">
                        Export Videos
                      </button>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium text-charcoal mb-2">Account Data</h3>
                      <p className="text-sm text-gray-600 mb-3">Profile, preferences, and settings</p>
                      <button className="px-4 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors text-sm font-medium">
                        Export Data
                      </button>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium text-charcoal mb-2">Twitter Analytics</h3>
                      <p className="text-sm text-gray-600 mb-3">Your Twitter engagement data</p>
                      <button className="px-4 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors text-sm font-medium">
                        Export Analytics
                      </button>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium text-charcoal mb-2">Full Export</h3>
                      <p className="text-sm text-gray-600 mb-3">Everything in one download</p>
                      <button className="px-4 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors text-sm font-medium">
                        Export All
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}