'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Review } from '@/types';

interface ReviewsContextType {
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'helpful'>) => void;
  getProductReviews: (productId: string) => Review[];
  getProductRating: (productId: string) => { rating: number; count: number };
  markHelpful: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

export function ReviewsProvider({ children }: { children: React.ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>([]);

  // Load reviews from localStorage on mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      const parsedReviews = JSON.parse(savedReviews);
      // Convert date strings back to Date objects
      const reviewsWithDates = parsedReviews.map((review: any) => ({
        ...review,
        createdAt: new Date(review.createdAt)
      }));
      setReviews(reviewsWithDates);
    }
  }, []);

  // Save reviews to localStorage whenever reviews change
  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (reviewData: Omit<Review, 'id' | 'createdAt' | 'helpful'>) => {
    const newReview: Review = {
      ...reviewData,
      id: Date.now().toString(),
      createdAt: new Date(),
      helpful: 0,
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(review => review.productId === productId);
  };

  const getProductRating = (productId: string) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) {
      return { rating: 0, count: 0 };
    }
    
    const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / productReviews.length;
    
    return {
      rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal place
      count: productReviews.length
    };
  };

  const markHelpful = (reviewId: string) => {
    setReviews(prev => 
      prev.map(review => 
        review.id === reviewId 
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    );
  };

  return (
    <ReviewsContext.Provider value={{
      reviews,
      addReview,
      getProductReviews,
      getProductRating,
      markHelpful
    }}>
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (context === undefined) {
    throw new Error('useReviews must be used within a ReviewsProvider');
  }
  return context;
}