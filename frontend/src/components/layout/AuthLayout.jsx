import { Outlet, useNavigate } from 'react-router-dom'
import { Play } from 'lucide-react'

export function AuthLayout() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-ivory to-cream flex flex-col">
      {/* Header */}
      <header className="p-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2"
        >
          <div className="w-10 h-10 bg-denim rounded-lg flex items-center justify-center">
            <Play className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-charcoal">TrendScout</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-gray-600">
        <p>© 2025 TrendScout. Transform Twitter into personalized video content.</p>
      </footer>
    </div>
  )
}