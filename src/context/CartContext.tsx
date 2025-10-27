'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Cart, CartItem, Product } from '@/types';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number) => boolean; // Returns true if successful
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => boolean; // Returns true if successful
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  getAvailableStock: (product: Product) => number; // Get remaining stock for a product
  canAddToCart: (product: Product, quantity: number) => boolean; // Check if quantity can be added
}

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartAction =
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' };

interface CartState {
  cart: Cart;
  isOpen: boolean;
}

const calculateCartTotals = (items: CartItem[]): { total: number; itemCount: number } => {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { total, itemCount };
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, quantity } = action.payload;
      
      // Check stock availability
      if (!product.inStock || product.stock <= 0) {
        return state; // Product out of stock
      }
      
      const existingItem = state.cart.items.find(item => item.product.id === product.id);
      const currentCartQuantity = existingItem ? existingItem.quantity : 0;
      const newTotalQuantity = currentCartQuantity + quantity;
      
      // Check if new total quantity exceeds stock
      if (newTotalQuantity > product.stock) {
        return state; // Cannot add more than available stock
      }
      
      let newItems: CartItem[];
      if (existingItem) {
        newItems = state.cart.items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: newTotalQuantity }
            : item
        );
      } else {
        newItems = [...state.cart.items, { product, quantity }];
      }
      
      const { total, itemCount } = calculateCartTotals(newItems);
      return {
        ...state,
        cart: { items: newItems, total, itemCount }
      };
    }
    
    case 'REMOVE_FROM_CART': {
      const newItems = state.cart.items.filter(item => item.product.id !== action.payload.productId);
      const { total, itemCount } = calculateCartTotals(newItems);
      return {
        ...state,
        cart: { items: newItems, total, itemCount }
      };
    }
    
    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      
      if (quantity <= 0) {
        const newItems = state.cart.items.filter(item => item.product.id !== productId);
        const { total, itemCount } = calculateCartTotals(newItems);
        return {
          ...state,
          cart: { items: newItems, total, itemCount }
        };
      }
      
      // Find the item and check stock
      const item = state.cart.items.find(item => item.product.id === productId);
      if (!item || !item.product.inStock || quantity > item.product.stock) {
        return state; // Cannot update to quantity that exceeds stock
      }
      
      const newItems = state.cart.items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      const { total, itemCount } = calculateCartTotals(newItems);
      return {
        ...state,
        cart: { items: newItems, total, itemCount }
      };
    }
    
    case 'CLEAR_CART':
      return {
        ...state,
        cart: { items: [], total: 0, itemCount: 0 }
      };
    
    case 'LOAD_CART':
      return {
        ...state,
        cart: action.payload
      };
    
    case 'TOGGLE_CART':
      return {
        ...state,
        isOpen: !state.isOpen
      };
    
    case 'OPEN_CART':
      return {
        ...state,
        isOpen: true
      };
    
    case 'CLOSE_CART':
      return {
        ...state,
        isOpen: false
      };
    
    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialState: CartState = {
    cart: { items: [], total: 0, itemCount: 0 },
    isOpen: false
  };
  
  const [state, dispatch] = useReducer(cartReducer, initialState);
  
  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('grocery-cart');
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart) as Cart;
        dispatch({ type: 'LOAD_CART', payload: cart });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);
  
  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('grocery-cart', JSON.stringify(state.cart));
  }, [state.cart]);
  
  const addToCart = (product: Product, quantity = 1): boolean => {
    // Check if we can add this quantity
    if (!canAddToCart(product, quantity)) {
      return false;
    }
    
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
    return true;
  };
  
  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { productId } });
  };
  
  const updateQuantity = (productId: string, quantity: number): boolean => {
    // Find the item and check stock
    const item = state.cart.items.find(item => item.product.id === productId);
    if (!item) return false;
    
    if (quantity <= 0) {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
      return true;
    }
    
    if (!item.product.inStock || quantity > item.product.stock) {
      return false; // Cannot update to quantity that exceeds stock
    }
    
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
    return true;
  };
  
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };
  
  const openCart = () => {
    dispatch({ type: 'OPEN_CART' });
  };
  
  const closeCart = () => {
    dispatch({ type: 'CLOSE_CART' });
  };
  
  const getAvailableStock = (product: Product): number => {
    if (!product.inStock) return 0;
    
    const cartItem = state.cart.items.find(item => item.product.id === product.id);
    const inCartQuantity = cartItem ? cartItem.quantity : 0;
    
    return Math.max(0, product.stock - inCartQuantity);
  };
  
  const canAddToCart = (product: Product, quantity: number): boolean => {
    if (!product.inStock || product.stock <= 0) return false;
    
    const availableStock = getAvailableStock(product);
    return quantity <= availableStock;
  };
  
  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isOpen: state.isOpen,
        openCart,
        closeCart,
        getAvailableStock,
        canAddToCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};