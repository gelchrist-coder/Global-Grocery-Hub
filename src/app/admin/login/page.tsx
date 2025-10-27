'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  User, 
  AlertCircle, 
  ShoppingBag, 
  Shield,
  ArrowRight,
  Sparkles,
  CheckCircle
} from 'lucide-react';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  const { login, isAuthenticated, isLoading } = useAdminAuth();
  const router = useRouter();

  // Mount animation
  useEffect(() => {
    setMounted(true);
  }, []);

  // Only redirect if already authenticated and user explicitly tries to access login
  useEffect(() => {
    if (isAuthenticated) {
      // Add a small delay to prevent flickering
      const timer = setTimeout(() => {
        router.push('/admin');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const success = await login(username, password);
      
      if (success) {
        router.push('/admin');
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-orange-200 rounded-full animate-pulse"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <span className="text-gray-600 font-medium">Initializing...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <span className="text-gray-600 font-medium">Welcome back! Redirecting...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-300 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-orange-100 to-orange-200 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className={`max-w-md w-full space-y-8 transform transition-all duration-1000 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          
          {/* Header Section */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-2xl shadow-xl transform transition-transform duration-300 group-hover:scale-105">
                  <Shield className="h-10 w-10 text-white" />
                  <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-300 animate-pulse" />
                </div>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
              Admin Portal
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Secure access to your store management
            </p>
            
            {/* Enhanced Demo Credentials Card */}
            <div className="bg-white/80 backdrop-blur-sm border border-orange-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-default">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-orange-100 p-2 rounded-full">
                  <User className="h-5 w-5 text-orange-600" />
                </div>
                <span className="ml-2 text-sm font-semibold text-orange-700">Demo Access</span>
              </div>
              <div className="space-y-2">
                <div className="bg-orange-50 rounded-lg p-3 hover:bg-orange-100 transition-colors duration-200 cursor-pointer"
                     onClick={() => setUsername('admin')}>
                  <p className="text-sm font-medium text-orange-800">Username:</p>
                  <p className="text-lg font-mono text-orange-900">admin</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-3 hover:bg-orange-100 transition-colors duration-200 cursor-pointer"
                     onClick={() => setPassword('admin123')}>
                  <p className="text-sm font-medium text-orange-800">Password:</p>
                  <p className="text-lg font-mono text-orange-900">admin123</p>
                </div>
              </div>
              <p className="text-xs text-orange-600 mt-3 text-center">
                💡 Click the fields above to auto-fill
              </p>
            </div>
          </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            
            {/* Username Field */}
            <div className="group">
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className={`h-5 w-5 transition-colors duration-200 ${
                    focusedField === 'username' ? 'text-orange-500' : 'text-gray-400'
                  }`} />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  className={`w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border-2 rounded-xl text-gray-900 placeholder-gray-500 
                    transition-all duration-300 focus:outline-none shadow-lg
                    ${focusedField === 'username' 
                      ? 'border-orange-400 shadow-orange-200/50 bg-white' 
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className={`h-5 w-5 transition-colors duration-200 ${
                    focusedField === 'password' ? 'text-orange-500' : 'text-gray-400'
                  }`} />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  className={`w-full pl-12 pr-12 py-4 bg-white/80 backdrop-blur-sm border-2 rounded-xl text-gray-900 placeholder-gray-500 
                    transition-all duration-300 focus:outline-none shadow-lg
                    ${focusedField === 'password' 
                      ? 'border-orange-400 shadow-orange-200/50 bg-white' 
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center hover:bg-gray-50 rounded-r-xl transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isSubmitting}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center space-x-3 shake">
              <div className="flex-shrink-0">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`group relative w-full flex justify-center items-center py-4 px-6 border border-transparent 
                text-lg font-semibold rounded-xl text-white transition-all duration-300 transform
                ${isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-105 hover:shadow-xl shadow-lg'
                } focus:outline-none focus:ring-4 focus:ring-orange-300 focus:ring-opacity-50`}
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-4">
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Shield className="h-6 w-6 text-orange-200 group-hover:text-white transition-colors duration-300" />
                )}
              </span>
              
              <span className="ml-3">
                {isSubmitting ? 'Authenticating...' : 'Access Admin Panel'}
              </span>
              
              {!isSubmitting && (
                <ArrowRight className="ml-3 h-5 w-5 text-orange-200 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
              )}
            </button>
          </div>

          {/* Back to Store Link */}
          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="group inline-flex items-center text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors duration-200"
            >
              <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
              <span className="ml-2">Back to Store</span>
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center pt-6">
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <Shield className="h-4 w-4" />
            <p className="text-sm">
              Secured by Global Grocery Hub
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}