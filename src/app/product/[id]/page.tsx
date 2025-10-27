'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';
import { useCart } from '@/context/CartContext';
import { useReviews } from '@/context/ReviewsContext';
import { useWishlist } from '@/context/WishlistContext';
import Header from '@/components/Header';
import ProductReviews from '@/components/ProductReviews';
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { products } = useProducts();
  const { addToCart, getAvailableStock, canAddToCart } = useCart();
  const { getProductRating } = useReviews();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [stockError, setStockError] = useState('');

  const product = products.find(p => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/" className="btn-primary">
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  const { rating: avgRating, count: reviewCount } = getProductRating(product.id);
  const inWishlist = isInWishlist(product.id);
  const images = [product.image]; // In a real app, you might have multiple images
  const availableStock = getAvailableStock(product);
  const maxQuantity = Math.min(product.stock || 0, availableStock);

  const handleAddToCart = () => {
    if (!canAddToCart(product, quantity)) {
      setStockError(`Cannot add ${quantity} items. Only ${availableStock} available.`);
      setTimeout(() => setStockError(''), 3000);
      return;
    }
    
    const success = addToCart(product, quantity);
    if (!success) {
      setStockError(`Cannot add ${quantity} items. Only ${availableStock} available.`);
      setTimeout(() => setStockError(''), 3000);
    } else {
      setStockError('');
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    const clampedQuantity = Math.max(1, Math.min(newQuantity, maxQuantity));
    setQuantity(clampedQuantity);
    if (newQuantity > maxQuantity) {
      setStockError(`Only ${maxQuantity} items available.`);
      setTimeout(() => setStockError(''), 3000);
    } else {
      setStockError('');
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden border">
              <Image
                src={images[selectedImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex space-x-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImageIndex === index ? 'border-primary-500' : 'border-gray-200'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.round(avgRating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-gray-600 ml-2">
                    {avgRating > 0 ? `${avgRating.toFixed(1)}` : 'No ratings'} 
                    ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl font-bold text-primary-600">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-gray-600">
                  {product.unit}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                  product.inStock && product.stock > 0
                    ? product.stock > 10
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock && product.stock > 0 
                    ? `✅ ${availableStock} Available` 
                    : '❌ Out of Stock'
                  }
                </div>
                <span className="text-sm text-gray-600 bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  🇬🇧 UK Import
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="border-t pt-6">
              <div className="flex items-center space-x-4 mb-4">
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= maxQuantity}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  (Max: {maxQuantity})
                </span>
              </div>

              {stockError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">{stockError}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock || product.stock <= 0 || availableStock <= 0}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>
                    {!product.inStock || product.stock <= 0 || availableStock <= 0 
                      ? 'Out of Stock' 
                      : 'Add to Cart'
                    }
                  </span>
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className={`btn-secondary flex items-center justify-center space-x-2 ${
                    inWishlist ? 'bg-red-50 text-red-600 border-red-200' : ''
                  }`}
                >
                  <Heart className={`h-5 w-5 ${inWishlist ? 'fill-current' : ''}`} />
                  <span>{inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                </button>
                <button className="btn-secondary flex items-center justify-center space-x-2">
                  <Share2 className="h-5 w-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Why Shop With Us</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Free delivery on orders over ₵750</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">100% authentic UK imports</span>
                </div>
                <div className="flex items-center space-x-3">
                  <RotateCcw className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">30-day return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Reviews */}
        <ProductReviews product={product} />

        {/* Related Products */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.id}`}
                  className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow p-4"
                >
                  <div className="relative aspect-square mb-3">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-1">{relatedProduct.name}</h4>
                  <p className="text-primary-600 font-semibold">
                    {formatCurrency(relatedProduct.price)}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </main>
    </div>
  );
}