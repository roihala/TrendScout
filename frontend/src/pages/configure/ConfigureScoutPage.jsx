import { useState } from 'react'
import { User, Palette, Mic, Brain, Save, RefreshCw, Sparkles } from 'lucide-react'

export function ConfigureScoutPage() {
  const [activeTab, setActiveTab] = useState('appearance')
  const [scoutConfig, setScoutConfig] = useState({
    appearance: {
      style: 'professional',
      outfit: 'business',
      background: 'office',
      expression: 'friendly',
    },
    personality: {
      tone: 'informative',
      style: 'news_anchor',
      enthusiasm: 'moderate',
      humor: 'occasional',
    },
    content: {
      topics: ['technology', 'business', 'startups'],
      sentiment: 'balanced',
      length: '15',
      depth: 'detailed',
    },
  })

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: User },
    { id: 'personality', label: 'Personality', icon: Brain },
    { id: 'voice', label: 'Voice & Style', icon: Mic },
    { id: 'content', label: 'Content', icon: Sparkles },
  ]

  const handleSave = () => {
    // TODO: Save configuration
    console.log('Saving Scout configuration:', scoutConfig)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-charcoal mb-4">Configure Scout</h1>
        <p className="text-gray-600">
          Customize Scout's appearance, personality, and content delivery style
        </p>
      </div>

      {/* Scout Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Preview */}
          <div className="md:w-1/3">
            <div className="aspect-square bg-gradient-to-br from-denim to-aqua rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <User className="w-24 h-24 mx-auto mb-2" />
                <p className="text-sm font-medium">Scout Preview</p>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-ivory rounded-lg hover:bg-cream transition-colors flex items-center justify-center gap-2 text-sm font-medium">
              <RefreshCw className="w-4 h-4" />
              Preview Changes
            </button>
          </div>

          {/* Configuration */}
          <div className="md:w-2/3">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'bg-denim text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Tab Content */}
            <div className="space-y-4">
              {activeTab === 'appearance' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Character Style
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option value="professional">Professional</option>
                      <option value="casual">Casual</option>
                      <option value="animated">Animated</option>
                      <option value="realistic">Realistic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Outfit
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Business', 'Casual', 'Tech', 'Creative', 'Formal', 'Sport'].map((outfit) => (
                        <button
                          key={outfit}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            scoutConfig.appearance.outfit === outfit.toLowerCase()
                              ? 'bg-denim text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {outfit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Background Environment
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Office', 'Studio', 'Home', 'Outdoor', 'Abstract', 'Minimal'].map((bg) => (
                        <button
                          key={bg}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            scoutConfig.appearance.background === bg.toLowerCase()
                              ? 'bg-denim text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'personality' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Presentation Style
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option value="news_anchor">News Anchor</option>
                      <option value="friend">Friendly Companion</option>
                      <option value="analyst">Data Analyst</option>
                      <option value="comedian">Comedian</option>
                      <option value="professor">Professor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Tone
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Serious', 'Lighthearted', 'Analytical', 'Conversational'].map((tone) => (
                        <button
                          key={tone}
                          className="px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Enthusiasm Level
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      defaultValue="3"
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>Calm</span>
                      <span>Moderate</span>
                      <span>Energetic</span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'voice' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Voice Type
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option value="male_professional">Male - Professional</option>
                      <option value="female_professional">Female - Professional</option>
                      <option value="male_casual">Male - Casual</option>
                      <option value="female_casual">Female - Casual</option>
                      <option value="neutral">Neutral</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Speaking Pace
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      defaultValue="3"
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>Slow</span>
                      <span>Normal</span>
                      <span>Fast</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Language & Accent
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option value="en-us">English (US)</option>
                      <option value="en-gb">English (UK)</option>
                      <option value="en-au">English (Australian)</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'content' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Focus Topics
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Technology', 'Business', 'AI', 'Startups', 'Design', 'Marketing', 'Finance', 'Health'].map((topic) => (
                        <button
                          key={topic}
                          className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Video Length (minutes)
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim">
                      <option value="5">5 minutes (Quick Update)</option>
                      <option value="10">10 minutes (Brief)</option>
                      <option value="15">15 minutes (Standard)</option>
                      <option value="20">20 minutes (Detailed)</option>
                      <option value="30">30 minutes (Comprehensive)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Content Filter
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm text-gray-600">Include positive sentiment</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm text-gray-600">Include trending topics</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm text-gray-600">Include replies and discussions</span>
                      </label>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button className="px-6 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium">
          Reset to Default
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-denim text-white rounded-lg hover:bg-denim-dark transition-colors font-medium flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Configuration
        </button>
      </div>
    </div>
  )
}