'use client';

import { useProducts } from '@/context/ProductContext';
import { useReviews } from '@/context/ReviewsContext';
import { useWishlist } from '@/context/WishlistContext';
import { useComparison } from '@/context/ComparisonContext';
import { 
  ShoppingBag, 
  Star, 
  Heart, 
  Scale, 
  TrendingUp, 
  TrendingDown,
  Package,
  AlertTriangle,
  DollarSign,
  Eye
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function AdminAnalytics() {
  const { products } = useProducts();
  const { reviews } = useReviews();
  const { wishlist } = useWishlist();
  const { compareList } = useComparison();

  // Calculate analytics
  const totalProducts = products.length;
  const inStockProducts = products.filter(p => p.inStock).length;
  const outOfStockProducts = totalProducts - inStockProducts;
  const totalReviews = reviews.length;
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  // Price analytics
  const prices = products.map(p => p.price);
  const totalValue = prices.reduce((sum, price) => sum + price, 0);
  const averagePrice = totalProducts > 0 ? totalValue / totalProducts : 0;
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  // Category breakdown
  const categoryStats = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Recent activity (mock data for demonstration)
  const recentActivity = [
    { type: 'product_added', message: 'New product added', time: '2 hours ago', icon: Package },
    { type: 'review', message: 'New review received', time: '3 hours ago', icon: Star },
    { type: 'wishlist', message: 'Product added to wishlist', time: '5 hours ago', icon: Heart },
    { type: 'comparison', message: 'Products compared', time: '1 day ago', icon: Scale },
  ];

  const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }: {
    title: string;
    value: string | number;
    icon: any;
    color: string;
    trend?: 'up' | 'down';
    trendValue?: string;
  }) => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && trendValue && (
            <div className={`flex items-center mt-1 text-sm ${
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend === 'up' ? (
                <TrendingUp className="h-4 w-4 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 mr-1" />
              )}
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Products"
          value={totalProducts}
          icon={Package}
          color="bg-blue-500"
          trend="up"
          trendValue="+12% this month"
        />
        <StatCard
          title="Total Reviews"
          value={totalReviews}
          icon={Star}
          color="bg-yellow-500"
          trend="up"
          trendValue="+8% this week"
        />
        <StatCard
          title="Wishlist Items"
          value={wishlist.length}
          icon={Heart}
          color="bg-red-500"
        />
        <StatCard
          title="Average Rating"
          value={averageRating.toFixed(1)}
          icon={Star}
          color="bg-green-500"
          trend="up"
          trendValue="+0.2 this month"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">In Stock</span>
              <span className="text-sm font-medium text-green-600">{inStockProducts} products</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Out of Stock</span>
              <span className="text-sm font-medium text-red-600">{outOfStockProducts} products</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${totalProducts > 0 ? (inStockProducts / totalProducts) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Analytics</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Average Price</span>
              <span className="text-sm font-medium">{formatCurrency(averagePrice)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Lowest Price</span>
              <span className="text-sm font-medium">{formatCurrency(minPrice)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Highest Price</span>
              <span className="text-sm font-medium">{formatCurrency(maxPrice)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h3>
          <div className="space-y-3">
            {Object.entries(categoryStats)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 3)
              .map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 truncate">{category}</span>
                  <span className="text-sm font-medium">{count} products</span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-full">
                  <activity.icon className="h-4 w-4 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alerts & Notifications</h3>
          <div className="space-y-4">
            {outOfStockProducts > 0 && (
              <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium text-red-900">
                    {outOfStockProducts} products out of stock
                  </p>
                  <p className="text-xs text-red-700">Consider restocking soon</p>
                </div>
              </div>
            )}
            
            {totalProducts === 0 && (
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">
                    No products in inventory
                  </p>
                  <p className="text-xs text-yellow-700">Add your first products to get started</p>
                </div>
              </div>
            )}

            {totalReviews === 0 && totalProducts > 0 && (
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <Star className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    No customer reviews yet
                  </p>
                  <p className="text-xs text-blue-700">Encourage customers to leave reviews</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}