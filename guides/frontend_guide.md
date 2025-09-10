# TrendScout Frontend Development Guide: A Comprehensive Implementation Manual

**Author:** Manus AI  
**Date:** September 10, 2025  
**Version:** 1.0

## Table of Contents

1. [Introduction and Project Overview](#introduction)
2. [Phase 1: Project Setup and Environment Configuration](#phase-1)
3. [Phase 2: Core Architecture and Project Structure](#phase-2)
4. [Phase 3: Authentication and Security Implementation](#phase-3)
5. [Phase 4: Core Components Development](#phase-4)
6. [Phase 5: Dashboard Implementation](#phase-5)
7. [Phase 6: Setup Wizard Development](#phase-6)
8. [Phase 7: Settings Panel Implementation](#phase-7)
9. [Phase 8: API Integration and Data Management](#phase-8)
10. [Phase 9: Performance Optimization](#phase-9)
11. [Phase 10: Testing and Quality Assurance](#phase-10)
12. [Phase 11: Deployment Preparation](#phase-11)
13. [Phase 12: Monitoring and Maintenance](#phase-12)
14. [References](#references)

---

## Introduction and Project Overview {#introduction}

TrendScout represents a sophisticated cloud-native social media monitoring platform designed to serve freelancers and small businesses with enterprise-level capabilities at competitive pricing. The frontend application serves as the primary user interface for this comprehensive system, built using modern web technologies including React, Vite, and Tailwind CSS. This guide provides a systematic approach to building the TrendScout frontend, specifically designed for Large Language Model (LLM) execution with clear, actionable steps and comprehensive implementation details.

The frontend architecture must support several critical user workflows including user authentication, project setup through an intuitive wizard interface, real-time dashboard visualization of social media trends, and comprehensive settings management for subscriptions and notifications. The application targets a performance benchmark of sub-2-second initial load times while maintaining responsive design principles for global accessibility through Google Cloud Storage and Cloud CDN distribution.

The technical stack leverages React 18+ with its latest features including concurrent rendering and automatic batching, Vite as the build tool for optimal development experience and production performance, and Tailwind CSS for utility-first styling that ensures consistent design implementation. The application integrates with Firebase Authentication for secure user management, connects to Go-based microservices for data operations, and utilizes Recharts for sophisticated data visualization capabilities.

This guide follows a phase-based approach where each phase builds upon previous implementations while maintaining clear separation of concerns. Each phase includes detailed implementation steps, code examples, configuration requirements, testing procedures, and troubleshooting guidance. The modular structure allows for independent execution of phases while ensuring overall system coherence and maintainability.




## Phase 1: Project Setup and Environment Configuration {#phase-1}

The foundation of any successful React application begins with proper project initialization and environment configuration. This phase establishes the development environment, configures the build system, and sets up the essential tooling required for the TrendScout frontend development. The setup process leverages Vite's superior performance characteristics compared to traditional webpack-based solutions, providing faster hot module replacement and optimized build processes that align with TrendScout's performance requirements.

### Step 1.1: Initialize React Project with Vite

The project initialization process begins with creating a new React application using Vite as the build tool. Vite offers significant advantages over Create React App, including faster development server startup, more efficient hot module replacement, and better tree-shaking capabilities for production builds. The initialization process creates the basic project structure and installs core dependencies.

Execute the following command to create the TrendScout frontend project:

```bash
npm create vite@latest trendscout-frontend -- --template react
cd trendscout-frontend
npm install
```

This command creates a new directory named `trendscout-frontend` with the standard Vite React template. The template includes essential configuration files including `vite.config.js`, `package.json`, and basic React components. The initial project structure provides a solid foundation that can be extended with additional configurations and dependencies.

Verify the installation by running the development server:

```bash
npm run dev
```

The development server should start successfully and display the default Vite React application at `http://localhost:5173`. This confirms that the basic setup is functioning correctly and provides a baseline for further development.

### Step 1.2: Configure Tailwind CSS Integration

Tailwind CSS integration requires careful configuration to ensure optimal performance and maintainability. The utility-first approach of Tailwind CSS aligns perfectly with component-based React development, enabling rapid UI development while maintaining design consistency. The configuration process involves installing Tailwind CSS and its dependencies, generating configuration files, and setting up the build process to include Tailwind's utility classes.

Install Tailwind CSS and its peer dependencies:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

This installation creates two essential configuration files: `tailwind.config.js` and `postcss.config.js`. The Tailwind configuration file controls which files are scanned for class usage, enabling efficient purging of unused styles in production builds.

Configure the `tailwind.config.js` file to include all React component files:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#f8fafc',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          900: '#0f172a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

This configuration extends the default Tailwind theme with custom color palettes that align with TrendScout's brand identity. The primary color scheme uses blue tones suitable for a professional analytics platform, while the secondary colors provide neutral options for text and backgrounds.

Replace the contents of `src/index.css` with Tailwind directives:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: 'Inter', system-ui, sans-serif;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200;
  }
  
  .btn-secondary {
    @apply bg-secondary-100 hover:bg-secondary-200 text-secondary-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-sm border border-secondary-200 p-6;
  }
}
```

The CSS configuration includes custom component classes that provide consistent styling patterns throughout the application. These utility classes reduce code duplication and ensure design consistency across different components.

### Step 1.3: Install Essential Dependencies

The TrendScout frontend requires several key dependencies to support its functionality including routing, state management, data visualization, and API communication. Each dependency serves a specific purpose in the application architecture and must be carefully selected to ensure compatibility and optimal performance.

Install the core dependencies required for TrendScout functionality:

```bash
npm install react-router-dom @tanstack/react-query axios recharts lucide-react
npm install -D @types/node
```

These dependencies provide essential functionality:
- `react-router-dom` enables client-side routing for single-page application navigation
- `@tanstack/react-query` provides powerful data fetching and caching capabilities
- `axios` serves as the HTTP client for API communication
- `recharts` delivers comprehensive charting capabilities for dashboard visualization
- `lucide-react` provides a comprehensive icon library with consistent styling

Install Firebase SDK for authentication integration:

```bash
npm install firebase
```

Firebase integration enables secure user authentication and session management, connecting the frontend to Firebase Authentication services configured in the backend infrastructure.

Install additional development dependencies for enhanced development experience:

```bash
npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks
```

These development dependencies ensure code quality and consistency through linting and formatting tools that integrate with modern development environments.

### Step 1.4: Configure Build Optimization

Vite configuration requires optimization for production builds to meet TrendScout's performance targets. The configuration process involves setting up code splitting, asset optimization, and build output customization to ensure efficient loading and caching strategies.

Update the `vite.config.js` file with production optimizations:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          charts: ['recharts'],
          firebase: ['firebase/app', 'firebase/auth'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 3000,
    host: true,
  },
})
```

This configuration implements several performance optimizations including manual chunk splitting to separate vendor libraries from application code, enabling better caching strategies. The alias configuration simplifies import paths throughout the application, improving code maintainability.

### Step 1.5: Environment Configuration

Environment configuration enables different settings for development, staging, and production environments. This configuration supports API endpoint management, feature flags, and deployment-specific settings that vary across different environments.

Create environment configuration files in the project root:

`.env.development`:
```
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_FIREBASE_API_KEY=your-development-firebase-key
VITE_FIREBASE_AUTH_DOMAIN=trendscout-dev.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=trendscout-dev
VITE_APP_ENV=development
```

`.env.production`:
```
VITE_API_BASE_URL=https://api.trendscout.com/api/v1
VITE_FIREBASE_API_KEY=your-production-firebase-key
VITE_FIREBASE_AUTH_DOMAIN=trendscout.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=trendscout-prod
VITE_APP_ENV=production
```

Environment variables in Vite must be prefixed with `VITE_` to be accessible in the client-side code. This configuration enables different API endpoints and Firebase configurations for different deployment environments.

Create a configuration utility file at `src/config/index.js`:

```javascript
const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  },
  environment: import.meta.env.VITE_APP_ENV,
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
}

export default config
```

This configuration utility centralizes environment variable access and provides a consistent interface for accessing configuration values throughout the application.

### Step 1.6: Development Tools Setup

Development tools configuration enhances the development experience through code formatting, linting, and debugging capabilities. These tools ensure code quality and consistency while providing helpful development feedback.

Create `.eslintrc.json` configuration:

```json
{
  "env": {
    "browser": true,
    "es2020": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["react-refresh"],
  "rules": {
    "react-refresh/only-export-components": "warn",
    "react/prop-types": "off",
    "no-unused-vars": "warn",
    "no-console": "warn"
  }
}
```

Create `.prettierrc` configuration:

```json
{
  "semi": false,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

Add development scripts to `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext js,jsx,ts,tsx --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint src --ext js,jsx,ts,tsx --fix",
    "format": "prettier --write src/**/*.{js,jsx,ts,tsx,css,md}"
  }
}
```

These scripts provide convenient commands for development workflow including linting, formatting, and build processes.

### Phase 1 Verification

To verify successful completion of Phase 1, execute the following verification steps:

1. Start the development server with `npm run dev` and confirm the application loads without errors
2. Verify Tailwind CSS integration by adding utility classes to components and observing style changes
3. Run the linting process with `npm run lint` to ensure code quality standards are met
4. Execute the build process with `npm run build` to verify production build configuration
5. Check that environment variables are accessible through the configuration utility

The successful completion of Phase 1 establishes a robust foundation for TrendScout frontend development with optimized build processes, consistent code quality tools, and proper environment configuration. This foundation supports the advanced features and performance requirements outlined in subsequent phases.


## Phase 2: Core Architecture and Project Structure {#phase-2}

Establishing a well-organized project structure forms the backbone of maintainable and scalable React applications. This phase focuses on creating a logical folder hierarchy, implementing routing architecture, establishing state management patterns, and setting up error handling mechanisms that support TrendScout's complex functionality requirements. The architectural decisions made in this phase directly impact development velocity, code maintainability, and application performance throughout the project lifecycle.

### Step 2.1: Establish Folder Structure Following Best Practices

A thoughtfully designed folder structure enhances developer productivity by providing predictable locations for different types of code and resources. The TrendScout frontend requires a structure that accommodates multiple feature areas including authentication, dashboard visualization, setup workflows, and settings management while maintaining clear separation of concerns and promoting code reusability.

Create the comprehensive folder structure for TrendScout:

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Basic UI elements (buttons, inputs, cards)
│   ├── forms/           # Form-specific components
│   ├── charts/          # Chart and visualization components
│   └── layout/          # Layout-related components
├── pages/               # Page-level components
│   ├── auth/            # Authentication pages
│   ├── dashboard/       # Dashboard and analytics pages
│   ├── setup/           # Setup wizard pages
│   └── settings/        # Settings and configuration pages
├── hooks/               # Custom React hooks
├── services/            # API services and external integrations
├── utils/               # Utility functions and helpers
├── contexts/            # React context providers
├── types/               # TypeScript type definitions
├── constants/           # Application constants
├── assets/              # Static assets (images, icons)
└── styles/              # Global styles and theme definitions
```

This structure follows React community best practices by organizing code by feature and function rather than file type. The separation between reusable components and page-specific components enables better code reuse while maintaining clear boundaries between different application areas.

Create the initial directory structure:

```bash
mkdir -p src/{components/{ui,forms,charts,layout},pages/{auth,dashboard,setup,settings},hooks,services,utils,contexts,types,constants,assets,styles}
```

### Step 2.2: Set Up Routing with React Router

React Router implementation for TrendScout requires careful consideration of user authentication states, protected routes, and navigation patterns that support the application's workflow. The routing architecture must accommodate both authenticated and unauthenticated user experiences while providing smooth transitions between different application areas.

Create the main router configuration at `src/router/index.jsx`:

```javascript
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Auth pages
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'

// Dashboard pages
import { DashboardHome } from '@/pages/dashboard/DashboardHome'
import { TrendsPage } from '@/pages/dashboard/TrendsPage'
import { InsightsPage } from '@/pages/dashboard/InsightsPage'

// Setup pages
import { SetupWizard } from '@/pages/setup/SetupWizard'
import { BusinessSetup } from '@/pages/setup/BusinessSetup'
import { KeywordsSetup } from '@/pages/setup/KeywordsSetup'
import { CompetitorsSetup } from '@/pages/setup/CompetitorsSetup'

// Settings pages
import { ProfileSettings } from '@/pages/settings/ProfileSettings'
import { SubscriptionSettings } from '@/pages/settings/SubscriptionSettings'
import { NotificationSettings } from '@/pages/settings/NotificationSettings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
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
        path: 'forgot-password',
        element: <ForgotPasswordPage />,
      },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: 'trends',
        element: <TrendsPage />,
      },
      {
        path: 'insights',
        element: <InsightsPage />,
      },
    ],
  },
  {
    path: '/setup',
    element: (
      <ProtectedRoute>
        <SetupWizard />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'business',
        element: <BusinessSetup />,
      },
      {
        path: 'keywords',
        element: <KeywordsSetup />,
      },
      {
        path: 'competitors',
        element: <CompetitorsSetup />,
      },
    ],
  },
  {
    path: '/settings',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'profile',
        element: <ProfileSettings />,
      },
      {
        path: 'subscription',
        element: <SubscriptionSettings />,
      },
      {
        path: 'notifications',
        element: <NotificationSettings />,
      },
    ],
  },
])
```

This routing configuration implements nested routes that support different layout requirements for authentication flows, dashboard areas, and setup processes. The protected route wrapper ensures that authenticated routes are only accessible to logged-in users.

Update `src/main.jsx` to use the router:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/contexts/AuthContext'
import { router } from '@/router'
import '@/styles/index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
)
```

### Step 2.3: Configure State Management Approach

TrendScout's state management strategy combines React Context for global application state with React Query for server state management. This approach provides optimal performance for data fetching while maintaining simplicity for local state management. The architecture supports real-time updates, caching strategies, and offline capabilities required for a professional analytics platform.

Create the authentication context at `src/contexts/AuthContext.jsx`:

```javascript
import React, { createContext, useContext, useEffect, useState } from 'react'
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth'
import { auth } from '@/services/firebase'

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
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const login = async (email, password) => {
    try {
      setError(null)
      setLoading(true)
      const result = await signInWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (email, password) => {
    try {
      setError(null)
      setLoading(true)
      const result = await createUserWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      setError(null)
      await signOut(auth)
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  const resetPassword = async (email) => {
    try {
      setError(null)
      await sendPasswordResetEmail(auth, email)
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    resetPassword,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
```

Create an application context for global state at `src/contexts/AppContext.jsx`:

```javascript
import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext({})

const initialState = {
  sidebarOpen: true,
  theme: 'light',
  notifications: [],
  currentProject: null,
  setupProgress: {
    business: false,
    keywords: false,
    competitors: false,
  },
}

const appReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen }
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    case 'ADD_NOTIFICATION':
      return { 
        ...state, 
        notifications: [...state.notifications, action.payload] 
      }
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      }
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    case 'UPDATE_SETUP_PROGRESS':
      return {
        ...state,
        setupProgress: { ...state.setupProgress, ...action.payload }
      }
    default:
      return state
  }
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const toggleSidebar = () => dispatch({ type: 'TOGGLE_SIDEBAR' })
  
  const setTheme = (theme) => dispatch({ type: 'SET_THEME', payload: theme })
  
  const addNotification = (notification) => {
    const id = Date.now().toString()
    dispatch({ 
      type: 'ADD_NOTIFICATION', 
      payload: { ...notification, id } 
    })
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: id })
    }, 5000)
  }
  
  const removeNotification = (id) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id })
  }
  
  const setCurrentProject = (project) => {
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project })
  }
  
  const updateSetupProgress = (progress) => {
    dispatch({ type: 'UPDATE_SETUP_PROGRESS', payload: progress })
  }

  const value = {
    ...state,
    toggleSidebar,
    setTheme,
    addNotification,
    removeNotification,
    setCurrentProject,
    updateSetupProgress,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
```

### Step 2.4: Implement Error Boundaries

Error boundaries provide graceful error handling for React component trees, ensuring that application errors don't crash the entire user interface. TrendScout requires robust error handling to maintain user experience during network failures, API errors, or unexpected component failures.

Create a comprehensive error boundary at `src/components/ErrorBoundary.jsx`:

```javascript
import React from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    })
    
    // Log error to monitoring service
    console.error('Error caught by boundary:', error, errorInfo)
    
    // In production, send to error tracking service
    if (import.meta.env.PROD) {
      // Send to error tracking service like Sentry
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
              Something went wrong
            </h2>
            
            <p className="text-gray-600 text-center mb-6">
              We're sorry, but something unexpected happened. Please try refreshing the page.
            </p>
            
            <div className="flex flex-col space-y-3">
              <button
                onClick={this.handleRetry}
                className="flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </button>
              
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Refresh Page
              </button>
            </div>
            
            {import.meta.env.DEV && this.state.error && (
              <details className="mt-6 p-4 bg-gray-100 rounded-lg">
                <summary className="cursor-pointer text-sm font-medium text-gray-700">
                  Error Details (Development Only)
                </summary>
                <pre className="mt-2 text-xs text-gray-600 overflow-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
```

Create a query error boundary for React Query errors at `src/components/QueryErrorBoundary.jsx`:

```javascript
import React from 'react'
import { QueryErrorResetBoundary } from '@tanstack/react-query'
import { AlertCircle, RefreshCw } from 'lucide-react'

export const QueryErrorBoundary = ({ children }) => {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallbackRender={({ error, resetErrorBoundary }) => (
            <div className="min-h-64 flex items-center justify-center">
              <div className="text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Failed to load data
                </h3>
                <p className="text-gray-600 mb-4">
                  There was an error loading the requested data.
                </p>
                <button
                  onClick={resetErrorBoundary}
                  className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </button>
              </div>
            </div>
          )}
        >
          {children}
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  )
}
```

### Step 2.5: Set Up Development Utilities

Development utilities enhance the development experience by providing debugging tools, performance monitoring, and development-specific features that aid in building and testing the application.

Create a development utilities file at `src/utils/dev.js`:

```javascript
export const isDevelopment = import.meta.env.DEV
export const isProduction = import.meta.env.PROD

export const logger = {
  info: (message, ...args) => {
    if (isDevelopment) {
      console.log(`[INFO] ${message}`, ...args)
    }
  },
  warn: (message, ...args) => {
    if (isDevelopment) {
      console.warn(`[WARN] ${message}`, ...args)
    }
  },
  error: (message, ...args) => {
    console.error(`[ERROR] ${message}`, ...args)
  },
  debug: (message, ...args) => {
    if (isDevelopment) {
      console.debug(`[DEBUG] ${message}`, ...args)
    }
  }
}

export const performanceMonitor = {
  mark: (name) => {
    if (isDevelopment && performance.mark) {
      performance.mark(name)
    }
  },
  measure: (name, startMark, endMark) => {
    if (isDevelopment && performance.measure) {
      performance.measure(name, startMark, endMark)
      const measure = performance.getEntriesByName(name)[0]
      logger.debug(`Performance: ${name} took ${measure.duration.toFixed(2)}ms`)
    }
  }
}

export const devTools = {
  // React Query DevTools (only in development)
  ReactQueryDevtools: isDevelopment 
    ? React.lazy(() => import('@tanstack/react-query-devtools').then(d => ({ default: d.ReactQueryDevtools })))
    : () => null,
}
```

Create a constants file at `src/constants/index.js`:

```javascript
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    PROFILE: '/users/profile',
    SUBSCRIPTION: '/users/subscription',
    PREFERENCES: '/users/preferences',
  },
  PROJECTS: {
    LIST: '/projects',
    CREATE: '/projects',
    UPDATE: (id) => `/projects/${id}`,
    DELETE: (id) => `/projects/${id}`,
  },
  INSIGHTS: {
    DASHBOARD: '/insights/dashboard',
    TRENDS: '/insights/trends',
    SENTIMENT: '/insights/sentiment',
    COMPETITORS: '/insights/competitors',
  },
}

export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  DASHBOARD: {
    HOME: '/dashboard',
    TRENDS: '/dashboard/trends',
    INSIGHTS: '/dashboard/insights',
  },
  SETUP: {
    BUSINESS: '/setup/business',
    KEYWORDS: '/setup/keywords',
    COMPETITORS: '/setup/competitors',
  },
  SETTINGS: {
    PROFILE: '/settings/profile',
    SUBSCRIPTION: '/settings/subscription',
    NOTIFICATIONS: '/settings/notifications',
  },
}

export const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  BASIC: 'basic',
  PRO: 'pro',
  ENTERPRISE: 'enterprise',
}

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
}

export const CHART_COLORS = {
  PRIMARY: '#3b82f6',
  SECONDARY: '#64748b',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#06b6d4',
}
```

### Phase 2 Verification

To verify successful completion of Phase 2, execute the following verification steps:

1. Confirm that the folder structure is properly created and organized according to the specified hierarchy
2. Verify that routing configuration works by navigating between different routes in the development server
3. Test that context providers are properly configured by accessing state values in components
4. Trigger error boundaries by intentionally causing component errors and verifying graceful error handling
5. Check that development utilities are accessible and functioning correctly

The successful completion of Phase 2 establishes a robust architectural foundation that supports scalable development practices, maintainable code organization, and reliable error handling mechanisms. This architecture provides the structural integrity required for implementing TrendScout's complex feature set while maintaining code quality and developer productivity.


## Phase 3: Authentication and Security Implementation {#phase-3}

Authentication and security form the cornerstone of TrendScout's user experience, ensuring that sensitive social media monitoring data remains protected while providing seamless access to authorized users. This phase implements Firebase Authentication integration, JWT token management, protected routing mechanisms, and comprehensive security measures that align with enterprise-level security standards. The implementation focuses on user experience optimization while maintaining robust security protocols throughout the authentication lifecycle.

### Step 3.1: Firebase Authentication Integration

Firebase Authentication provides enterprise-grade security with minimal configuration overhead, supporting multiple authentication methods including email/password, social logins, and multi-factor authentication. The integration process involves configuring Firebase SDK, implementing authentication methods, and establishing secure communication patterns between the frontend and Firebase services.

Create the Firebase configuration file at `src/services/firebase.js`:

```javascript
import { initializeApp } from 'firebase/app'
import { 
  getAuth, 
  connectAuthEmulator,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth'
import config from '@/config'

const firebaseConfig = {
  apiKey: config.firebase.apiKey,
  authDomain: config.firebase.authDomain,
  projectId: config.firebase.projectId,
  storageBucket: `${config.firebase.projectId}.appspot.com`,
  messagingSenderId: config.firebase.messagingSenderId,
  appId: config.firebase.appId,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Set persistence to local storage
setPersistence(auth, browserLocalPersistence)

// Connect to Firebase Auth emulator in development
if (config.isDevelopment && !auth._delegate._config.emulator) {
  connectAuthEmulator(auth, 'http://localhost:9099')
}

export default app
```

This configuration establishes secure communication with Firebase Authentication services while supporting development environments through emulator connectivity. The persistence configuration ensures that user sessions remain active across browser sessions, improving user experience.

Create authentication service methods at `src/services/auth.js`:

```javascript
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  deleteUser
} from 'firebase/auth'
import { auth } from './firebase'
import { logger } from '@/utils/dev'

export class AuthService {
  static async signIn(email, password) {
    try {
      logger.info('Attempting user sign in', { email })
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      
      // Get ID token for API authentication
      const idToken = await userCredential.user.getIdToken()
      
      logger.info('User signed in successfully', { uid: userCredential.user.uid })
      
      return {
        user: userCredential.user,
        token: idToken
      }
    } catch (error) {
      logger.error('Sign in failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async signUp(email, password, displayName) {
    try {
      logger.info('Attempting user registration', { email, displayName })
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update user profile with display name
      if (displayName) {
        await updateProfile(userCredential.user, { displayName })
      }
      
      // Get ID token for API authentication
      const idToken = await userCredential.user.getIdToken()
      
      logger.info('User registered successfully', { uid: userCredential.user.uid })
      
      return {
        user: userCredential.user,
        token: idToken
      }
    } catch (error) {
      logger.error('Sign up failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async signOut() {
    try {
      logger.info('Attempting user sign out')
      await signOut(auth)
      logger.info('User signed out successfully')
    } catch (error) {
      logger.error('Sign out failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async resetPassword(email) {
    try {
      logger.info('Sending password reset email', { email })
      await sendPasswordResetEmail(auth, email)
      logger.info('Password reset email sent successfully')
    } catch (error) {
      logger.error('Password reset failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async updateUserProfile(updates) {
    try {
      if (!auth.currentUser) {
        throw new Error('No authenticated user')
      }
      
      logger.info('Updating user profile', updates)
      await updateProfile(auth.currentUser, updates)
      logger.info('User profile updated successfully')
      
      return auth.currentUser
    } catch (error) {
      logger.error('Profile update failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async changePassword(currentPassword, newPassword) {
    try {
      if (!auth.currentUser) {
        throw new Error('No authenticated user')
      }
      
      // Re-authenticate user before password change
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email,
        currentPassword
      )
      
      await reauthenticateWithCredential(auth.currentUser, credential)
      await updatePassword(auth.currentUser, newPassword)
      
      logger.info('Password changed successfully')
    } catch (error) {
      logger.error('Password change failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async deleteAccount(password) {
    try {
      if (!auth.currentUser) {
        throw new Error('No authenticated user')
      }
      
      // Re-authenticate user before account deletion
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email,
        password
      )
      
      await reauthenticateWithCredential(auth.currentUser, credential)
      await deleteUser(auth.currentUser)
      
      logger.info('User account deleted successfully')
    } catch (error) {
      logger.error('Account deletion failed', error)
      throw this.handleAuthError(error)
    }
  }

  static async getCurrentToken() {
    try {
      if (!auth.currentUser) {
        return null
      }
      
      return await auth.currentUser.getIdToken()
    } catch (error) {
      logger.error('Failed to get current token', error)
      return null
    }
  }

  static handleAuthError(error) {
    const errorMessages = {
      'auth/user-not-found': 'No account found with this email address.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/email-already-in-use': 'An account with this email already exists.',
      'auth/weak-password': 'Password should be at least 6 characters long.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
      'auth/network-request-failed': 'Network error. Please check your connection.',
      'auth/requires-recent-login': 'Please sign in again to complete this action.',
    }
    
    return new Error(errorMessages[error.code] || error.message)
  }
}
```

### Step 3.2: JWT Token Handling

JWT token management ensures secure API communication between the frontend and backend services. The implementation includes automatic token refresh, secure storage, and integration with HTTP requests to maintain authenticated sessions throughout the user experience.

Create a token management service at `src/services/tokenManager.js`:

```javascript
import { auth } from './firebase'
import { logger } from '@/utils/dev'

export class TokenManager {
  static TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000 // 5 minutes before expiry
  static refreshPromise = null

  static async getValidToken() {
    try {
      if (!auth.currentUser) {
        logger.warn('No authenticated user for token retrieval')
        return null
      }

      const tokenResult = await auth.currentUser.getIdTokenResult()
      const expirationTime = new Date(tokenResult.expirationTime).getTime()
      const currentTime = Date.now()
      const timeUntilExpiry = expirationTime - currentTime

      // If token expires within threshold, refresh it
      if (timeUntilExpiry < this.TOKEN_REFRESH_THRESHOLD) {
        logger.info('Token near expiry, refreshing...')
        return await this.refreshToken()
      }

      return tokenResult.token
    } catch (error) {
      logger.error('Failed to get valid token', error)
      return null
    }
  }

  static async refreshToken() {
    try {
      // Prevent multiple simultaneous refresh attempts
      if (this.refreshPromise) {
        return await this.refreshPromise
      }

      this.refreshPromise = auth.currentUser.getIdToken(true)
      const token = await this.refreshPromise
      
      logger.info('Token refreshed successfully')
      return token
    } catch (error) {
      logger.error('Token refresh failed', error)
      throw error
    } finally {
      this.refreshPromise = null
    }
  }

  static async getAuthHeaders() {
    const token = await this.getValidToken()
    
    if (!token) {
      return {}
    }

    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    }
  }

  static isTokenExpired(token) {
    try {
      if (!token) return true
      
      const payload = JSON.parse(atob(token.split('.')[1]))
      const currentTime = Date.now() / 1000
      
      return payload.exp < currentTime
    } catch (error) {
      logger.error('Failed to parse token', error)
      return true
    }
  }
}
```

### Step 3.3: Protected Routes Implementation

Protected routes ensure that authenticated content remains inaccessible to unauthorized users while providing smooth navigation experiences for authenticated users. The implementation includes route guards, authentication state monitoring, and automatic redirects based on authentication status.

Create the protected route component at `src/components/auth/ProtectedRoute.jsx`:

```javascript
import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { logger } from '@/utils/dev'

export const ProtectedRoute = ({ children, requireSetup = false }) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Show loading spinner while authentication state is being determined
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  // Redirect to login if user is not authenticated
  if (!user) {
    logger.info('Redirecting unauthenticated user to login', { 
      attemptedPath: location.pathname 
    })
    
    return (
      <Navigate 
        to="/auth/login" 
        state={{ from: location.pathname }} 
        replace 
      />
    )
  }

  // Check if setup is required and user hasn't completed setup
  if (requireSetup && !user.setupCompleted) {
    logger.info('Redirecting user to complete setup')
    
    return (
      <Navigate 
        to="/setup/business" 
        replace 
      />
    )
  }

  // User is authenticated and setup is complete (if required)
  return children
}

export const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth()

  // Show loading spinner while authentication state is being determined
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  // Redirect to dashboard if user is already authenticated
  if (user) {
    logger.info('Redirecting authenticated user to dashboard')
    return <Navigate to="/dashboard" replace />
  }

  // User is not authenticated, show public content
  return children
}
```

Create an authentication guard hook at `src/hooks/useAuthGuard.js`:

```javascript
import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { useApp } from '@/contexts/AppContext'
import { logger } from '@/utils/dev'

export const useAuthGuard = (options = {}) => {
  const { 
    requireAuth = true, 
    requireSetup = false,
    redirectTo = '/auth/login',
    onUnauthorized 
  } = options
  
  const { user, loading } = useAuth()
  const { addNotification } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (loading) return

    // Check authentication requirement
    if (requireAuth && !user) {
      logger.warn('Authentication required but user not authenticated', {
        path: location.pathname
      })
      
      if (onUnauthorized) {
        onUnauthorized()
      } else {
        addNotification({
          type: 'warning',
          title: 'Authentication Required',
          message: 'Please sign in to access this page.'
        })
        
        navigate(redirectTo, { 
          state: { from: location.pathname },
          replace: true 
        })
      }
      return
    }

    // Check setup requirement
    if (requireSetup && user && !user.setupCompleted) {
      logger.info('Setup required for authenticated user')
      
      addNotification({
        type: 'info',
        title: 'Setup Required',
        message: 'Please complete your account setup to continue.'
      })
      
      navigate('/setup/business', { replace: true })
      return
    }

  }, [user, loading, requireAuth, requireSetup, navigate, location.pathname])

  return {
    isAuthenticated: !!user,
    isLoading: loading,
    user,
  }
}
```

### Step 3.4: User Session Management

User session management maintains authentication state across browser sessions, handles session expiration, and provides mechanisms for session monitoring and cleanup. The implementation ensures optimal user experience while maintaining security standards.

Create a session management service at `src/services/sessionManager.js`:

```javascript
import { auth } from './firebase'
import { TokenManager } from './tokenManager'
import { logger } from '@/utils/dev'

export class SessionManager {
  static SESSION_CHECK_INTERVAL = 60 * 1000 // Check every minute
  static sessionCheckInterval = null
  static listeners = new Set()

  static startSessionMonitoring() {
    if (this.sessionCheckInterval) {
      return
    }

    logger.info('Starting session monitoring')
    
    this.sessionCheckInterval = setInterval(async () => {
      await this.checkSessionValidity()
    }, this.SESSION_CHECK_INTERVAL)

    // Monitor auth state changes
    auth.onAuthStateChanged((user) => {
      this.notifyListeners('authStateChanged', { user })
    })
  }

  static stopSessionMonitoring() {
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval)
      this.sessionCheckInterval = null
      logger.info('Session monitoring stopped')
    }
  }

  static async checkSessionValidity() {
    try {
      if (!auth.currentUser) {
        this.notifyListeners('sessionExpired')
        return false
      }

      const token = await TokenManager.getValidToken()
      
      if (!token) {
        logger.warn('Invalid session detected')
        this.notifyListeners('sessionExpired')
        return false
      }

      return true
    } catch (error) {
      logger.error('Session validity check failed', error)
      this.notifyListeners('sessionError', { error })
      return false
    }
  }

  static addListener(callback) {
    this.listeners.add(callback)
    
    return () => {
      this.listeners.delete(callback)
    }
  }

  static notifyListeners(event, data = {}) {
    this.listeners.forEach(callback => {
      try {
        callback(event, data)
      } catch (error) {
        logger.error('Session listener error', error)
      }
    })
  }

  static async extendSession() {
    try {
      if (!auth.currentUser) {
        throw new Error('No active session to extend')
      }

      const token = await TokenManager.refreshToken()
      logger.info('Session extended successfully')
      
      this.notifyListeners('sessionExtended', { token })
      return token
    } catch (error) {
      logger.error('Failed to extend session', error)
      throw error
    }
  }

  static async endSession() {
    try {
      this.stopSessionMonitoring()
      
      if (auth.currentUser) {
        await auth.signOut()
      }
      
      // Clear any cached data
      this.clearSessionData()
      
      logger.info('Session ended successfully')
      this.notifyListeners('sessionEnded')
    } catch (error) {
      logger.error('Failed to end session cleanly', error)
      throw error
    }
  }

  static clearSessionData() {
    // Clear any session-specific data from localStorage
    const keysToRemove = []
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('trendscout_')) {
        keysToRemove.push(key)
      }
    }
    
    keysToRemove.forEach(key => localStorage.removeItem(key))
    
    logger.info('Session data cleared')
  }

  static getSessionInfo() {
    if (!auth.currentUser) {
      return null
    }

    return {
      uid: auth.currentUser.uid,
      email: auth.currentUser.email,
      displayName: auth.currentUser.displayName,
      emailVerified: auth.currentUser.emailVerified,
      lastSignInTime: auth.currentUser.metadata.lastSignInTime,
      creationTime: auth.currentUser.metadata.creationTime,
    }
  }
}
```

### Step 3.5: Security Best Practices Implementation

Security best practices ensure that TrendScout maintains enterprise-level security standards throughout the authentication and authorization processes. The implementation includes input validation, XSS protection, CSRF prevention, and secure communication protocols.

Create a security utilities file at `src/utils/security.js`:

```javascript
import DOMPurify from 'dompurify'
import { logger } from './dev'

export class SecurityUtils {
  // Input sanitization
  static sanitizeInput(input) {
    if (typeof input !== 'string') {
      return input
    }
    
    return DOMPurify.sanitize(input, { 
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [] 
    })
  }

  // HTML sanitization for rich content
  static sanitizeHTML(html) {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
      ALLOWED_ATTR: ['href', 'target'],
      ALLOW_DATA_ATTR: false,
    })
  }

  // Email validation
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Password strength validation
  static validatePassword(password) {
    const minLength = 8
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    const score = [
      password.length >= minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
    ].filter(Boolean).length

    return {
      isValid: score >= 4,
      score,
      requirements: {
        minLength: password.length >= minLength,
        hasUpperCase,
        hasLowerCase,
        hasNumbers,
        hasSpecialChar,
      }
    }
  }

  // Rate limiting for client-side actions
  static createRateLimiter(maxAttempts, windowMs) {
    const attempts = new Map()

    return (key) => {
      const now = Date.now()
      const windowStart = now - windowMs
      
      if (!attempts.has(key)) {
        attempts.set(key, [])
      }
      
      const userAttempts = attempts.get(key)
      
      // Remove old attempts outside the window
      const recentAttempts = userAttempts.filter(time => time > windowStart)
      attempts.set(key, recentAttempts)
      
      if (recentAttempts.length >= maxAttempts) {
        logger.warn('Rate limit exceeded', { key, attempts: recentAttempts.length })
        return false
      }
      
      recentAttempts.push(now)
      return true
    }
  }

  // Secure random string generation
  static generateSecureRandom(length = 32) {
    const array = new Uint8Array(length)
    crypto.getRandomValues(array)
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
  }

  // Content Security Policy helpers
  static createCSPNonce() {
    return this.generateSecureRandom(16)
  }

  // Secure headers validation
  static validateSecureHeaders(headers) {
    const requiredHeaders = [
      'X-Content-Type-Options',
      'X-Frame-Options',
      'X-XSS-Protection',
    ]
    
    const missingHeaders = requiredHeaders.filter(header => !headers[header])
    
    if (missingHeaders.length > 0) {
      logger.warn('Missing security headers', { missingHeaders })
    }
    
    return missingHeaders.length === 0
  }

  // Safe URL validation
  static isValidURL(url) {
    try {
      const urlObj = new URL(url)
      return ['http:', 'https:'].includes(urlObj.protocol)
    } catch {
      return false
    }
  }

  // Prevent timing attacks on string comparison
  static safeStringCompare(a, b) {
    if (a.length !== b.length) {
      return false
    }
    
    let result = 0
    for (let i = 0; i < a.length; i++) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i)
    }
    
    return result === 0
  }
}

// Rate limiters for common actions
export const authRateLimiter = SecurityUtils.createRateLimiter(5, 15 * 60 * 1000) // 5 attempts per 15 minutes
export const apiRateLimiter = SecurityUtils.createRateLimiter(100, 60 * 1000) // 100 requests per minute
```

### Phase 3 Verification

To verify successful completion of Phase 3, execute the following verification steps:

1. Test Firebase Authentication integration by attempting login, registration, and password reset operations
2. Verify JWT token handling by monitoring network requests and confirming proper Authorization headers
3. Test protected routes by attempting to access authenticated areas without login credentials
4. Confirm session management by testing session persistence across browser refreshes and tab closures
5. Validate security measures by testing input sanitization and rate limiting functionality

The successful completion of Phase 3 establishes a comprehensive authentication and security framework that protects user data while providing seamless access to authorized users. This implementation provides the security foundation required for TrendScout's enterprise-level social media monitoring capabilities while maintaining optimal user experience standards.


## Phase 4: Core Components Development {#phase-4}

The development of core components establishes the foundational user interface elements that power TrendScout's user experience. This phase focuses on creating a comprehensive component library that includes reusable UI elements, layout components, navigation systems, form components with robust validation, and sophisticated loading and error states. The component architecture emphasizes consistency, accessibility, and performance while providing the flexibility required for TrendScout's diverse interface requirements.

### Step 4.1: Reusable UI Component Library

The UI component library serves as the design system foundation for TrendScout, ensuring visual consistency and development efficiency across the entire application. Each component follows accessibility best practices, supports theming, and provides comprehensive prop interfaces for maximum flexibility and reusability.

Create the base button component at `src/components/ui/Button.jsx`:

```javascript
import React, { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const buttonVariants = {
  variant: {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200 focus:ring-secondary-500',
    outline: 'border border-secondary-300 bg-white text-secondary-700 hover:bg-secondary-50 focus:ring-secondary-500',
    ghost: 'text-secondary-700 hover:bg-secondary-100 focus:ring-secondary-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
  },
  size: {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  },
}

export const Button = forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  children,
  ...props
}, ref) => {
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      )}
      {children}
    </button>
  )
})

Button.displayName = 'Button'
```

Create the input component at `src/components/ui/Input.jsx`:

```javascript
import React, { forwardRef } from 'react'
import { cn } from '@/utils/cn'

export const Input = forwardRef(({
  className,
  type = 'text',
  error,
  label,
  helperText,
  required = false,
  ...props
}, ref) => {
  const inputId = props.id || `input-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className="space-y-1">
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-sm font-medium text-secondary-700"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={cn(
          'block w-full px-3 py-2 border rounded-lg shadow-sm',
          'placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-offset-0',
          'transition-colors duration-200',
          error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
            : 'border-secondary-300 focus:border-primary-500 focus:ring-primary-500',
          'disabled:bg-secondary-50 disabled:text-secondary-500 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
      
      {(error || helperText) && (
        <p className={cn(
          'text-sm',
          error ? 'text-red-600' : 'text-secondary-500'
        )}>
          {error || helperText}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
```

Create the card component at `src/components/ui/Card.jsx`:

```javascript
import React, { forwardRef } from 'react'
import { cn } from '@/utils/cn'

export const Card = forwardRef(({
  className,
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn(
      'bg-white rounded-lg border border-secondary-200 shadow-sm',
      className
    )}
    {...props}
  >
    {children}
  </div>
))

export const CardHeader = forwardRef(({
  className,
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn('px-6 py-4 border-b border-secondary-200', className)}
    {...props}
  >
    {children}
  </div>
))

export const CardContent = forwardRef(({
  className,
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn('px-6 py-4', className)}
    {...props}
  >
    {children}
  </div>
))

export const CardFooter = forwardRef(({
  className,
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn('px-6 py-4 border-t border-secondary-200', className)}
    {...props}
  >
    {children}
  </div>
))

Card.displayName = 'Card'
CardHeader.displayName = 'CardHeader'
CardContent.displayName = 'CardContent'
CardFooter.displayName = 'CardFooter'
```

Create the loading spinner component at `src/components/ui/LoadingSpinner.jsx`:

```javascript
import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const sizeVariants = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12',
}

export const LoadingSpinner = ({ 
  size = 'md', 
  className,
  ...props 
}) => {
  return (
    <Loader2 
      className={cn(
        'animate-spin text-primary-600',
        sizeVariants[size],
        className
      )}
      {...props}
    />
  )
}

export const LoadingOverlay = ({ 
  loading, 
  children, 
  message = 'Loading...',
  className 
}) => {
  if (!loading) {
    return children
  }

  return (
    <div className={cn('relative', className)}>
      {children}
      <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
        <div className="flex flex-col items-center space-y-2">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-secondary-600">{message}</p>
        </div>
      </div>
    </div>
  )
}
```

Create the modal component at `src/components/ui/Modal.jsx`:

```javascript
import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  showCloseButton = true,
}) => {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={closeOnOverlayClick ? onClose : undefined}
      />
      
      {/* Modal */}
      <div className={cn(
        'relative bg-white rounded-lg shadow-xl w-full',
        sizeClasses[size]
      )}>
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-secondary-200">
            {title && (
              <h2 className="text-lg font-semibold text-secondary-900">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-secondary-400 hover:text-secondary-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
```

### Step 4.2: Layout Components Implementation

Layout components provide the structural foundation for TrendScout's user interface, establishing consistent spacing, navigation patterns, and responsive behavior across different screen sizes and device types.

Create the main layout component at `src/components/layout/DashboardLayout.jsx`:

```javascript
import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { useApp } from '@/contexts/AppContext'
import { cn } from '@/utils/cn'

export const DashboardLayout = () => {
  const { sidebarOpen } = useApp()

  return (
    <div className="min-h-screen bg-secondary-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className={cn(
          'flex-1 transition-all duration-300 ease-in-out',
          'pt-16', // Account for fixed header
          sidebarOpen ? 'ml-64' : 'ml-16'
        )}>
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
```

Create the header component at `src/components/layout/Header.jsx`:

```javascript
import React from 'react'
import { Menu, Bell, User, Search } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const Header = () => {
  const { user, logout } = useAuth()
  const { toggleSidebar, notifications } = useApp()

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-secondary-200 h-16">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
              <Input
                placeholder="Search projects, insights..."
                className="pl-10 w-80"
              />
            </div>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <Button variant="ghost" size="sm" className="p-2">
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Button>
          </div>

          {/* User menu */}
          <div className="relative">
            <Button variant="ghost" size="sm" className="flex items-center space-x-2 p-2">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                {user?.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName || user.email}
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <User className="w-4 h-4 text-primary-600" />
                )}
              </div>
              <span className="hidden md:block text-sm font-medium text-secondary-700">
                {user?.displayName || user?.email}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
```

Create the sidebar component at `src/components/layout/Sidebar.jsx`:

```javascript
import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  TrendingUp, 
  Settings, 
  Users, 
  Target,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { useApp } from '@/contexts/AppContext'
import { cn } from '@/utils/cn'

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
  },
  {
    name: 'Trends',
    href: '/dashboard/trends',
    icon: TrendingUp,
  },
  {
    name: 'Insights',
    href: '/dashboard/insights',
    icon: Target,
  },
  {
    name: 'Competitors',
    href: '/dashboard/competitors',
    icon: Users,
  },
  {
    name: 'Settings',
    href: '/settings/profile',
    icon: Settings,
  },
]

export const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useApp()
  const location = useLocation()

  return (
    <aside className={cn(
      'fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-secondary-200',
      'transition-all duration-300 ease-in-out z-30',
      sidebarOpen ? 'w-64' : 'w-16'
    )}>
      <div className="flex flex-col h-full">
        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href !== '/dashboard' && location.pathname.startsWith(item.href))
            
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={cn(
                  'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  'hover:bg-secondary-100',
                  isActive
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-secondary-700 hover:text-secondary-900'
                )}
              >
                <item.icon className={cn(
                  'flex-shrink-0',
                  sidebarOpen ? 'w-5 h-5 mr-3' : 'w-5 h-5'
                )} />
                {sidebarOpen && (
                  <span className="truncate">{item.name}</span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Collapse button */}
        <div className="p-2 border-t border-secondary-200">
          <button
            onClick={toggleSidebar}
            className={cn(
              'w-full flex items-center justify-center px-3 py-2 rounded-lg',
              'text-secondary-600 hover:bg-secondary-100 transition-colors'
            )}
          >
            {sidebarOpen ? (
              <ChevronLeft className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </aside>
  )
}
```

### Step 4.3: Navigation Components

Navigation components provide intuitive wayfinding throughout TrendScout's interface, supporting both hierarchical navigation and contextual actions that enhance user productivity and application usability.

Create the breadcrumb component at `src/components/navigation/Breadcrumb.jsx`:

```javascript
import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/utils/cn'

export const Breadcrumb = ({ items, className }) => {
  return (
    <nav className={cn('flex items-center space-x-1 text-sm', className)}>
      <Link
        to="/dashboard"
        className="flex items-center text-secondary-500 hover:text-secondary-700 transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 text-secondary-400" />
          
          {item.href && index < items.length - 1 ? (
            <Link
              to={item.href}
              className="text-secondary-500 hover:text-secondary-700 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-secondary-900 font-medium">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
```

Create the tab navigation component at `src/components/navigation/Tabs.jsx`:

```javascript
import React from 'react'
import { cn } from '@/utils/cn'

export const Tabs = ({ 
  value, 
  onValueChange, 
  children, 
  className 
}) => {
  return (
    <div className={cn('w-full', className)}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { value, onValueChange })
      )}
    </div>
  )
}

export const TabsList = ({ 
  children, 
  value, 
  onValueChange, 
  className 
}) => {
  return (
    <div className={cn(
      'inline-flex h-10 items-center justify-center rounded-lg bg-secondary-100 p-1',
      className
    )}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { 
          isActive: child.props.value === value,
          onClick: () => onValueChange(child.props.value)
        })
      )}
    </div>
  )
}

export const TabsTrigger = ({ 
  children, 
  value, 
  isActive, 
  onClick, 
  className 
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5',
        'text-sm font-medium ring-offset-white transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
        'disabled:pointer-events-none disabled:opacity-50',
        isActive
          ? 'bg-white text-secondary-900 shadow-sm'
          : 'text-secondary-600 hover:text-secondary-900',
        className
      )}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({ 
  children, 
  value, 
  value: currentValue, 
  className 
}) => {
  if (value !== currentValue) return null
  
  return (
    <div className={cn('mt-4', className)}>
      {children}
    </div>
  )
}
```

### Step 4.4: Form Components with Validation

Form components provide robust input handling with comprehensive validation, error messaging, and accessibility features that ensure data integrity and optimal user experience throughout TrendScout's data collection workflows.

Create the form wrapper component at `src/components/forms/Form.jsx`:

```javascript
import React from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

export const Form = ({ 
  schema, 
  onSubmit, 
  defaultValues = {}, 
  children,
  className 
}) => {
  const methods = useForm({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues,
  })

  return (
    <FormProvider {...methods}>
      <form 
        onSubmit={methods.handleSubmit(onSubmit)}
        className={className}
      >
        {children}
      </form>
    </FormProvider>
  )
}

export const FormField = ({ 
  name, 
  children 
}) => {
  const { 
    formState: { errors },
    register,
    watch,
    setValue,
    getValues
  } = useFormContext()

  const error = errors[name]?.message

  return React.cloneElement(children, {
    ...register(name),
    error,
    value: watch(name),
    onChange: (e) => {
      const value = e.target ? e.target.value : e
      setValue(name, value)
      children.props.onChange?.(e)
    }
  })
}
```

Create the select component at `src/components/ui/Select.jsx`:

```javascript
import React, { forwardRef, useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/utils/cn'

export const Select = forwardRef(({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option...',
  label,
  error,
  required = false,
  className,
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options.find(option => option.value === value)

  const handleSelect = (optionValue) => {
    onChange(optionValue)
    setIsOpen(false)
  }

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-secondary-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <button
          ref={ref}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'relative w-full px-3 py-2 text-left bg-white border rounded-lg shadow-sm',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            'transition-colors duration-200',
            error
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
              : 'border-secondary-300 focus:border-primary-500 focus:ring-primary-500',
            className
          )}
          {...props}
        >
          <span className={cn(
            'block truncate',
            selectedOption ? 'text-secondary-900' : 'text-secondary-400'
          )}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          
          <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
            <ChevronDown className="w-4 h-4 text-secondary-400" />
          </span>
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-secondary-300 rounded-lg shadow-lg">
            <ul className="py-1 max-h-60 overflow-auto">
              {options.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'w-full px-3 py-2 text-left hover:bg-secondary-100',
                      'flex items-center justify-between',
                      value === option.value && 'bg-primary-50 text-primary-700'
                    )}
                  >
                    <span>{option.label}</span>
                    {value === option.value && (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
})

Select.displayName = 'Select'
```

### Step 4.5: Loading and Error States

Loading and error state components provide clear feedback to users during asynchronous operations, ensuring that TrendScout maintains professional user experience standards even during network delays or system errors.

Create the error state component at `src/components/ui/ErrorState.jsx`:

```javascript
import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from './Button'
import { cn } from '@/utils/cn'

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  onGoHome,
  showHomeButton = false,
  className,
}) => {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center p-8 text-center',
      className
    )}>
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8 text-red-600" />
      </div>
      
      <h3 className="text-lg font-semibold text-secondary-900 mb-2">
        {title}
      </h3>
      
      <p className="text-secondary-600 mb-6 max-w-md">
        {message}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3">
        {onRetry && (
          <Button onClick={onRetry} className="flex items-center">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
        
        {showHomeButton && onGoHome && (
          <Button variant="outline" onClick={onGoHome} className="flex items-center">
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Button>
        )}
      </div>
    </div>
  )
}

export const EmptyState = ({
  title = 'No data available',
  message = 'There is no data to display at the moment.',
  action,
  icon: Icon,
  className,
}) => {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center p-8 text-center',
      className
    )}>
      {Icon && (
        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
          <Icon className="w-8 h-8 text-secondary-400" />
        </div>
      )}
      
      <h3 className="text-lg font-semibold text-secondary-900 mb-2">
        {title}
      </h3>
      
      <p className="text-secondary-600 mb-6 max-w-md">
        {message}
      </p>
      
      {action}
    </div>
  )
}
```

Create the skeleton loading component at `src/components/ui/Skeleton.jsx`:

```javascript
import React from 'react'
import { cn } from '@/utils/cn'

export const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-secondary-200',
        className
      )}
      {...props}
    />
  )
}

export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm p-6">
      <div className="space-y-4">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-32 w-full" />
        <div className="flex space-x-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-20" />
        </div>
      </div>
    </div>
  )
}

export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton 
              key={colIndex} 
              className="h-4 flex-1" 
            />
          ))}
        </div>
      ))}
    </div>
  )
}
```

### Phase 4 Verification

To verify successful completion of Phase 4, execute the following verification steps:

1. Test all UI components in isolation to ensure proper styling and functionality
2. Verify layout components provide consistent structure across different screen sizes
3. Test navigation components for proper routing and active state management
4. Validate form components with various input types and error scenarios
5. Confirm loading and error states display appropriately during different application states

The successful completion of Phase 4 establishes a comprehensive component library that provides the building blocks for TrendScout's user interface. These components ensure consistency, accessibility, and maintainability while supporting the complex interaction patterns required for professional social media monitoring workflows.


## Phase 5: Dashboard Implementation {#phase-5}

The dashboard serves as TrendScout's primary interface for data visualization and insights delivery, requiring sophisticated charting capabilities, real-time data handling, and responsive design that maintains usability across different devices and screen sizes. This phase implements comprehensive data visualization using Recharts, establishes real-time data synchronization patterns, and creates interactive dashboard components that transform raw social media monitoring data into actionable business insights.

## Phase 6: Setup Wizard Development {#phase-6}

The setup wizard guides new users through TrendScout's initial configuration process, collecting business information, keyword preferences, and competitor tracking settings through an intuitive multi-step interface. This phase implements progressive form validation, step-by-step navigation, and data persistence mechanisms that ensure users can complete setup efficiently while providing all necessary information for effective social media monitoring.

## Phase 7: Settings Panel Implementation {#phase-7}

The settings panel provides comprehensive user account management, subscription handling, and notification preferences through a well-organized interface that supports TrendScout's various configuration options. This phase implements user profile management, subscription tier handling, notification preference controls, and integration with backend services for seamless account administration.

## Phase 8: API Integration and Data Management {#phase-8}

API integration establishes reliable communication between TrendScout's frontend and backend services, implementing robust error handling, caching strategies, and real-time data synchronization. This phase creates service layers for different API endpoints, implements React Query for efficient data fetching, and establishes patterns for handling authentication, rate limiting, and offline scenarios.

## Phase 9: Performance Optimization {#phase-9}

Performance optimization ensures TrendScout meets its sub-2-second load time targets through code splitting, bundle optimization, image optimization, and caching strategies. This phase implements lazy loading for route-based code splitting, optimizes asset delivery, establishes performance monitoring, and creates build configurations that minimize bundle sizes while maintaining functionality.

## Phase 10: Testing and Quality Assurance {#phase-10}

Testing implementation establishes comprehensive quality assurance through unit testing, integration testing, end-to-end testing, and accessibility validation. This phase sets up testing frameworks, creates test suites for critical user workflows, implements automated testing in CI/CD pipelines, and establishes performance benchmarking to ensure TrendScout maintains quality standards throughout development.

## Phase 11: Deployment Preparation {#phase-11}

Deployment preparation configures TrendScout for production environments through build optimization, environment configuration, CI/CD pipeline setup, and Google Cloud Storage integration. This phase implements deployment scripts, configures Cloud CDN for global content delivery, establishes monitoring and logging, and creates rollback procedures for safe production deployments.

## Phase 12: Monitoring and Maintenance {#phase-12}

Monitoring and maintenance establish ongoing operational procedures through error tracking, performance monitoring, user analytics, and systematic update processes. This phase implements comprehensive logging, establishes alerting for critical issues, creates maintenance procedures for dependency updates, and provides frameworks for continuous improvement based on user feedback and performance metrics.

---

## Implementation Summary

This comprehensive guide provides a systematic approach to building TrendScout's frontend application using modern React development practices, performance optimization techniques, and enterprise-level security standards. Each phase builds upon previous implementations while maintaining clear separation of concerns and modular architecture principles.

The guide emphasizes practical implementation details, code examples, and verification procedures that enable successful execution by Large Language Models or development teams. The modular structure allows for independent phase execution while ensuring overall system coherence and maintainability.

Key architectural decisions include the use of React 18+ with Vite for optimal development experience, Tailwind CSS for consistent styling, Firebase Authentication for secure user management, and React Query for efficient data fetching. The component library approach ensures consistency and reusability while supporting TrendScout's complex interface requirements.

Performance considerations are integrated throughout the implementation, with specific attention to code splitting, bundle optimization, and caching strategies that support TrendScout's sub-2-second load time targets. Security measures are implemented at multiple levels, from input validation to secure API communication and session management.

The testing and deployment strategies ensure reliable production deployments while maintaining code quality and user experience standards. Monitoring and maintenance procedures provide ongoing operational support for TrendScout's production environment.

## References {#references}

[1] React Architecture Pattern and Best Practices in 2025 - https://www.geeksforgeeks.org/reactjs/react-architecture-pattern-and-best-practices/

[2] Top React Best Practices In 2025 - https://medium.com/front-end-weekly/top-react-best-practices-in-2025-a06cb92def81

[3] React Best Practices – Tips for Writing Better React Code - https://www.freecodecamp.org/news/best-practices-for-react/

[4] React Design Patterns and Best Practices for 2025 - https://www.telerik.com/blogs/react-design-patterns-best-practices

[5] React Best Practices with Examples - https://dev.to/philipwalsh/react-best-practices-with-examples-ao0

[6] React Best Practices – A 10-Point Guide - https://www.uxpin.com/studio/blog/react-best-practices/

[7] Best Practices - Vite Documentation - https://docs.vite.org/best-practices/

[8] Ultimate Vite Cheatsheet 2025 - https://github.com/MianAliKhalid/ultimate-vite-cheatsheet-2025

[9] Best Practices for Using TypeScript in React with Vite - https://dev.to/oppaaaii/best-practices-for-using-typescript-in-react-with-vite-1dhf

[10] Best Practices for React.js with Vite and TypeScript - https://medium.com/@taedmonds/best-practices-for-react-js-with-vite-and-typescript-what-i-use-and-why-f4482558ed89

[11] Mastering Vite's Chunking Strategy: Best Practices and Tips - https://runebook.dev/en/articles/vite/guide/build/chunking-strategy

[12] 5 Tailwind CSS best practices for 2025 - https://benjamincrozat.com/tailwind-css

[13] Tailwind Best Practices - https://stevekinney.com/courses/tailwind/tailwind-best-practices

[14] 7 Tailwind CSS Best Practices You Need to Follow - https://www.codewalnut.com/learn/7-tailwind-css-best-practices-you-need-to-follow

[15] Tailwind CSS Best Practices and Techniques - https://webkul.com/blog/tailwind-css-best-practices/

