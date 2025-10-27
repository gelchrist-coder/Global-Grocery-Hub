'use client';

import { useState } from 'react';
import { Star, ThumbsUp, MessageCircle, Filter, ChevronDown } from 'lucide-react';
import { useReviews } from '@/context/ReviewsContext';
import { Product, Review } from '@/types';

interface ProductReviewsProps {
  product: Product;
  showAddReview?: boolean;
}

interface ReviewFormData {
  userName: string;
  userEmail: string;
  rating: number;
  title: string;
  comment: string;
}

function StarRating({ rating, size = 'md', interactive = false, onRatingChange }: {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };

  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${
            star <= rating 
              ? 'text-yellow-400 fill-current' 
              : 'text-gray-300'
          } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
          onClick={() => interactive && onRatingChange?.(star)}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, onMarkHelpful }: { 
  review: Review; 
  onMarkHelpful: (reviewId: string) => void;
}) {
  const timeAgo = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 30) return `${diffInDays} days ago`;
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
    return `${Math.floor(diffInDays / 365)} years ago`;
  };

  return (
    <div className="border-b border-gray-200 pb-6 mb-6 last:border-b-0">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-medium text-gray-900">{review.userName}</span>
            {review.verified && (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">
                Verified Purchase
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <StarRating rating={review.rating} size="sm" />
            <span className="text-sm text-gray-500">{timeAgo(review.createdAt)}</span>
          </div>
        </div>
      </div>
      
      <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
      <p className="text-gray-700 mb-4">{review.comment}</p>
      
      <div className="flex items-center space-x-4">
        <button
          onClick={() => onMarkHelpful(review.id)}
          className="flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ThumbsUp className="h-4 w-4" />
          <span>Helpful ({review.helpful})</span>
        </button>
      </div>
    </div>
  );
}

export default function ProductReviews({ product, showAddReview = true }: ProductReviewsProps) {
  const { getProductReviews, getProductRating, addReview, markHelpful } = useReviews();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest' | 'lowest' | 'helpful'>('newest');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  
  const [formData, setFormData] = useState<ReviewFormData>({
    userName: '',
    userEmail: '',
    rating: 5,
    title: '',
    comment: ''
  });

  const productReviews = getProductReviews(product.id);
  const { rating: avgRating, count: reviewCount } = getProductRating(product.id);

  // Filter and sort reviews
  const filteredReviews = productReviews
    .filter(review => filterRating === 'all' || review.rating === filterRating)
    .sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        case 'helpful':
          return b.helpful - a.helpful;
        case 'newest':
        default:
          return b.createdAt.getTime() - a.createdAt.getTime();
      }
    });

  // Rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: productReviews.filter(review => review.rating === rating).length,
    percentage: reviewCount > 0 ? (productReviews.filter(review => review.rating === rating).length / reviewCount) * 100 : 0
  }));

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    addReview({
      productId: product.id,
      userName: formData.userName,
      userEmail: formData.userEmail,
      rating: formData.rating,
      title: formData.title,
      comment: formData.comment,
      verified: Math.random() > 0.3 // 70% chance of being "verified"
    });

    // Reset form
    setFormData({
      userName: '',
      userEmail: '',
      rating: 5,
      title: '',
      comment: ''
    });
    setShowReviewForm(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <MessageCircle className="h-5 w-5" />
          <span>Customer Reviews</span>
        </h3>
        {showAddReview && (
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="btn-primary text-sm"
          >
            Write a Review
          </button>
        )}
      </div>

      {/* Reviews Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Overall Rating */}
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {avgRating > 0 ? avgRating.toFixed(1) : 'No ratings'}
          </div>
          <StarRating rating={Math.round(avgRating)} size="lg" />
          <p className="text-gray-600 mt-2">
            Based on {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
          </p>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center space-x-2">
              <span className="text-sm w-6">{rating}</span>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Form */}
      {showReviewForm && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h4 className="text-lg font-medium text-gray-900 mb-4">Write a Review</h4>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.userName}
                  onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.userEmail}
                  onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating *
              </label>
              <StarRating
                rating={formData.rating}
                size="lg"
                interactive
                onRatingChange={(rating) => setFormData({ ...formData, rating })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Review Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Sum up your experience in a few words"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Review *
              </label>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Tell others about your experience with this product..."
                required
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn-primary">
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters and Sorting */}
      {reviewCount > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                className="text-sm border border-gray-300 rounded-md px-2 py-1"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div>
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onMarkHelpful={markHelpful}
            />
          ))
        ) : reviewCount > 0 ? (
          <div className="text-center py-8 text-gray-500">
            No reviews match your current filters.
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h4>
            <p>Be the first to review this product!</p>
          </div>
        )}
      </div>
    </div>
  );
}