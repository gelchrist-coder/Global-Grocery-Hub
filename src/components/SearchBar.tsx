'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Product } from '@/types';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';

interface SearchBarProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onProductSelect?: (product: Product) => void;
  className?: string;
}

export default function SearchBar({ 
  products, 
  searchQuery, 
  onSearchChange, 
  onProductSelect,
  className = '' 
}: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [popularSearches] = useState(['biscuits', 'milk', 'rice', 'oil', 'cereals']);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products based on search query
  const searchResults = searchQuery.trim().length > 0 ? products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 6) : [];

  const handleSearchSubmit = (query: string) => {
    if (query.trim()) {
      // Add to recent searches
      const newRecentSearches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(newRecentSearches);
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));
      
      onSearchChange(query);
      setIsOpen(false);
    }
  };

  const handleInputChange = (value: string) => {
    onSearchChange(value);
    setIsOpen(value.length > 0 || true);
  };

  const clearSearch = () => {
    onSearchChange('');
    inputRef.current?.focus();
  };

  const handleProductClick = (product: Product) => {
    onProductSelect?.(product);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search for UK products..."
          value={searchQuery}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSearchSubmit(searchQuery);
            }
          }}
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-2">
                Products ({searchResults.length})
              </div>
              {searchResults.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg text-left transition-colors"
                >
                  <div className="relative w-10 h-10 flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {product.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {product.category} • {formatCurrency(product.price)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No Results */}
          {searchQuery.trim().length > 0 && searchResults.length === 0 && (
            <div className="p-4 text-center text-gray-500">
              <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No products found for "{searchQuery}"</p>
              <p className="text-xs text-gray-400 mt-1">Try searching for biscuits, milk, or cereals</p>
            </div>
          )}

          {/* Recent Searches */}
          {searchQuery.trim().length === 0 && recentSearches.length > 0 && (
            <div className="p-2 border-b border-gray-100">
              <div className="flex items-center space-x-2 text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-2">
                <Clock className="h-3 w-3" />
                <span>Recent Searches</span>
              </div>
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSearchSubmit(search)}
                  className="w-full text-left p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-700 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          )}

          {/* Popular Searches */}
          {searchQuery.trim().length === 0 && (
            <div className="p-2">
              <div className="flex items-center space-x-2 text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-2">
                <TrendingUp className="h-3 w-3" />
                <span>Popular Searches</span>
              </div>
              {popularSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSearchSubmit(search)}
                  className="w-full text-left p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-700 transition-colors capitalize"
                >
                  {search}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}