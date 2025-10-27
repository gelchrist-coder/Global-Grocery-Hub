'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Lock, ShieldAlert, ArrowLeft } from 'lucide-react';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
}

export default function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-warm flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-8 h-8 border-4 border-primary-200 border-t-primary-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-warm flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
              <ShieldAlert className="h-8 w-8 text-red-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Access Denied
            </h2>
            
            <p className="text-neutral-600 mb-6">
              You need to be logged in as an administrator to access this page.
            </p>
            
            <div className="space-y-3">
              <Link
                href="/admin/login"
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <Lock className="h-4 w-4" />
                <span>Admin Login</span>
              </Link>
              
              <Link
                href="/"
                className="btn-secondary w-full flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Store</span>
              </Link>
            </div>
            
            <div className="mt-6 text-xs text-neutral-500">
              <p>Unauthorized access attempt logged</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}