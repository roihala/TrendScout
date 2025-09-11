import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState(null)

  useEffect(() => {
    // Simulate auth check - in production, this would be Firebase
    const checkAuth = () => {
      const storedUser = localStorage.getItem('trendscout_user')
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        setUser(userData)
        setUserProfile({
          setupComplete: true,
          twitterConnected: true,
        })
      }
      setLoading(false)
    }

    // Simulate async auth check
    setTimeout(checkAuth, 500)
  }, [])

  const login = async (email, password) => {
    // Mock login - replace with Firebase in production
    const mockUser = {
      uid: 'user123',
      email: email,
      displayName: email.split('@')[0],
      getIdToken: () => Promise.resolve('mock-token-123'),
    }
    setUser(mockUser)
    setUserProfile({
      setupComplete: true,
      twitterConnected: true,
    })
    localStorage.setItem('trendscout_user', JSON.stringify(mockUser))
    return mockUser
  }

  const register = async (email, password) => {
    // Mock registration - replace with Firebase in production
    return login(email, password)
  }

  const logout = async () => {
    setUser(null)
    setUserProfile(null)
    localStorage.removeItem('trendscout_user')
  }

  const value = {
    user,
    loading,
    userProfile,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}