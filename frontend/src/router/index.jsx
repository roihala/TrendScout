import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Auth pages
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'

// Main app pages
import { ScoutPage } from '@/pages/scout/ScoutPage'
import { DiaryPage } from '@/pages/diary/DiaryPage'
import { ConfigureScoutPage } from '@/pages/configure/ConfigureScoutPage'
import { SettingsPage } from '@/pages/settings/SettingsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/scout" replace />,
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
      {
        path: '',
        element: <Navigate to="/auth/login" replace />,
      }
    ],
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'scout',
        element: <ScoutPage />,
      },
      {
        path: 'diary',
        element: <DiaryPage />,
      },
      {
        path: 'configure',
        element: <ConfigureScoutPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
])