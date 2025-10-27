/**
 * Utility functions for the Global Grocery Hub application
 */

/**
 * Format a number as Ghana Cedis currency
 * @param amount - The amount to format
 * @returns Formatted currency string with ₵ symbol
 */
export const formatCurrency = (amount: number): string => {
  return `₵${amount.toFixed(2)}`;
};

/**
 * Calculate tax amount (15% VAT for Ghana)
 * @param subtotal - The subtotal amount
 * @returns Tax amount
 */
export const calculateTax = (subtotal: number): number => {
  return subtotal * 0.15; // 15% VAT in Ghana
};

/**
 * Calculate shipping cost
 * @param subtotal - The subtotal amount
 * @returns Shipping cost (free for orders over ₵750)
 */
export const calculateShipping = (subtotal: number): number => {
  return subtotal >= 750 ? 0 : 50; // Free shipping over ₵750, otherwise ₵50
};