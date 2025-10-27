'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, Plus, Heart, Scale } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useComparison } from '@/context/ComparisonContext';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, getAvailableStock, canAddToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare, compareCount, maxCompareItems } = useComparison();
  const [isAdding, setIsAdding] = useState(false);
  const [showStockError, setShowStockError] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const availableStock = getAvailableStock(product);
  const isOutOfStock = !product.inStock || product.stock <= 0 || availableStock <= 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking add to cart
    
    if (!canAddToCart(product, 1)) {
      setShowStockError(true);
      setTimeout(() => setShowStockError(false), 3000);
      return;
    }
    
    setIsAdding(true);
    const success = addToCart(product, 1);
    
    if (!success) {
      setShowStockError(true);
      setTimeout(() => setShowStockError(false), 3000);
    }
    
    // Add a small delay for visual feedback
    setTimeout(() => {
      setIsAdding(false);
    }, 300);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking wishlist
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking compare
    if (inCompare) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="h-4 w-4 text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Link href={`/product/${product.id}`} className="card-hover group block">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {/* Action Buttons */}
        <div className="absolute top-2 right-2 flex flex-col space-y-2">
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={`p-2 rounded-full shadow-md transition-all duration-200 ${
              inWishlist 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-white text-gray-600 hover:text-red-500 hover:bg-gray-50'
            }`}
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
          
          {/* Compare Button */}
          <button
            onClick={handleCompareToggle}
            disabled={!inCompare && compareCount >= maxCompareItems}
            className={`p-2 rounded-full shadow-md transition-all duration-200 ${
              inCompare 
                ? 'bg-blue-500 text-white hover:bg-blue-600' 
                : !inCompare && compareCount >= maxCompareItems
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-white text-gray-600 hover:text-blue-500 hover:bg-gray-50'
            }`}
            title={
              inCompare ? 'Remove from comparison' : 
              compareCount >= maxCompareItems ? `Maximum ${maxCompareItems} products for comparison` :
              'Add to comparison'
            }
          >
            <Scale className={`h-4 w-4 ${inCompare ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Out of Stock</span>
          </div>
        )}
        
        {!isOutOfStock && availableStock <= 5 && (
          <div className="absolute bottom-2 left-2 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded">
            Only {availableStock} left!
          </div>
        )}
        
        {showStockError && (
          <div className="absolute inset-0 bg-red-500 bg-opacity-90 flex items-center justify-center">
            <span className="text-white font-semibold text-sm text-center px-2">
              Cannot add more.<br/>Stock limit reached!
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center space-x-1">
            {renderStars(product.rating)}
          </div>
          <span className="ml-2 text-sm text-gray-500">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(product.price)}
            </span>
            {product.unit && (
              <span className="text-sm text-gray-500 ml-1">
                {product.unit}
              </span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAdding}
            className={`
              flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200
              ${!isOutOfStock
                ? isAdding
                  ? 'bg-green-500 text-white'
                  : 'bg-primary-600 hover:bg-primary-700 text-white hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
            title={isOutOfStock ? 'Out of stock' : `Add to cart (${availableStock} available)`}
          >
            {isAdding ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Plus className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Category Tag */}
        <div className="mt-3">
          <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>
      </div>
    </Link>
  );
}