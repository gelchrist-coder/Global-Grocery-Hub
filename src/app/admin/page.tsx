'use client';

import { useState } from 'react';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import AdminNav from '@/components/AdminNav';
import AdminAnalytics from '@/components/AdminAnalytics';
import AdminProductManagement from '@/components/AdminProductManagement';
import AdminReviews from '@/components/AdminReviews';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminAnalytics />;
      case 'products':
        return <AdminProductManagement />;
      case 'reviews':
        return <AdminReviews />;
      case 'orders':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Order Management</h3>
            <p className="text-gray-600">Order management features coming soon...</p>
          </div>
        );
      case 'customers':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Customer Management</h3>
            <p className="text-gray-600">Customer management features coming soon...</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Advanced Analytics</h3>
            <p className="text-gray-600">Advanced analytics features coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Store Settings</h3>
            <p className="text-gray-600">Store settings features coming soon...</p>
          </div>
        );
      default:
        return <AdminAnalytics />;
    }
  };

  return (
    <AdminProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <AdminNav activeTab={activeTab} onTabChange={setActiveTab} />
        
        {/* Main Content */}
        <div className="lg:pl-64">
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </AdminProtectedRoute>
  );
}