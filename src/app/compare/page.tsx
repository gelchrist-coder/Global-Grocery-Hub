'use client';

import { useState } from 'react';
import { useComparison } from '@/context/ComparisonContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import Header from '@/components/Header';
import { ArrowLeft, X, ShoppingCart, Heart, Star, Scale } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useComparison();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');

  const comparisonFeatures = [
    { key: 'image', label: 'Product', type: 'image' },
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'price', label: 'Price', type: 'price' },
    { key: 'category', label: 'Category', type: 'text' },
    { key: 'rating', label: 'Rating', type: 'rating' },
    { key: 'reviewCount', label: 'Reviews', type: 'number' },
    { key: 'inStock', label: 'Availability', type: 'stock' },
    { key: 'unit', label: 'Unit', type: 'text' },
    { key: 'description', label: 'Description', type: 'description' },
  ];

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
  };

  const handleAddToWishlist = (product: any) => {
    if (!isInWishlist(product.id)) {
      addToWishlist(product);
    }
  };

  const renderFeatureValue = (product: any, feature: any) => {
    const value = product[feature.key];
    
    switch (feature.type) {
      case 'image':
        return (
          <div className="relative w-24 h-24 mx-auto">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        );
      case 'price':
        return <span className="font-bold text-lg text-primary-600">{formatCurrency(value)}</span>;
      case 'rating':
        return (
          <div className="flex items-center justify-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${
                  star <= Math.round(value) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="ml-1 text-sm text-gray-600">{value.toFixed(1)}</span>
          </div>
        );
      case 'stock':
        return (
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {value ? 'In Stock' : 'Out of Stock'}
          </span>
        );
      case 'number':
        return <span>{value}</span>;
      case 'description':
        return <p className="text-sm text-gray-600 line-clamp-3">{value}</p>;
      case 'text':
      default:
        return <span>{value || 'N/A'}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              href="/"
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Store</span>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-2">
                <Scale className="h-8 w-8 text-primary-600" />
                <span>Product Comparison</span>
              </h1>
              <p className="text-gray-600 mt-1">
                Compare {compareList.length} products side by side
              </p>
            </div>
          </div>
          
          {compareList.length > 0 && (
            <button
              onClick={clearCompare}
              className="btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Comparison Table */}
        {compareList.length === 0 ? (
          <div className="text-center py-16">
            <Scale className="h-24 w-24 mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">No products to compare</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start adding products to comparison to see them side by side. You can compare up to 4 products at once.
            </p>
            <Link href="/" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-900 bg-gray-50">
                      Features
                    </th>
                    {compareList.map((product) => (
                      <th key={product.id} className="px-6 py-4 text-center min-w-64 relative">
                        <button
                          onClick={() => removeFromCompare(product.id)}
                          className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="Remove from comparison"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <Link
                          href={`/product/${product.id}`}
                          className="text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                        >
                          {product.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonFeatures.map((feature) => (
                    <tr key={feature.key} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 bg-gray-50">
                        {feature.label}
                      </td>
                      {compareList.map((product) => (
                        <td key={product.id} className="px-6 py-4 text-center text-sm text-gray-900">
                          {renderFeatureValue(product, feature)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  
                  {/* Action Buttons Row */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      Actions
                    </td>
                    {compareList.map((product) => (
                      <td key={product.id} className="px-6 py-4 text-center">
                        <div className="space-y-2">
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={!product.inStock}
                            className="w-full btn-primary text-sm flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ShoppingCart className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </button>
                          <button
                            onClick={() => handleAddToWishlist(product)}
                            className={`w-full btn-secondary text-sm flex items-center justify-center space-x-2 ${
                              isInWishlist(product.id) ? 'bg-red-50 text-red-600 border-red-200' : ''
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                            <span>{isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}</span>
                          </button>
                          <Link
                            href={`/product/${product.id}`}
                            className="w-full btn-secondary text-sm flex items-center justify-center"
                          >
                            View Details
                          </Link>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Comparison Tips */}
        {compareList.length > 0 && (
          <div className="mt-12 bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Comparison Tips</h3>
            <ul className="text-blue-800 space-y-2 text-sm">
              <li>• Compare products from the same category for the best insights</li>
              <li>• Look at ratings and review counts to gauge customer satisfaction</li>
              <li>• Consider price per unit when comparing different package sizes</li>
              <li>• Check stock availability before making your decision</li>
              <li>• You can compare up to 4 products at once</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}