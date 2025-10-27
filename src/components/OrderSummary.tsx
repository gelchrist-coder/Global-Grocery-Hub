'use client';

import Image from 'next/image';
import { Cart } from '@/types';
import { Truck, Shield, Clock } from 'lucide-react';
import { formatCurrency, calculateShipping, calculateTax } from '@/lib/utils';

interface OrderSummaryProps {
  cart: Cart;
}

export default function OrderSummary({ cart }: OrderSummaryProps) {
  const shipping = calculateShipping(cart.total);
  const tax = calculateTax(cart.total);
  const finalTotal = cart.total + shipping + tax;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Order Summary
      </h3>

      {/* Order Items */}
      <div className="space-y-4 mb-6">
        {cart.items.map((item) => (
          <div key={item.product.id} className="flex space-x-3">
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {item.product.name}
              </h4>
              <p className="text-sm text-gray-500">
                Qty: {item.quantity} × {formatCurrency(item.product.price)}
              </p>
            </div>
            <div className="text-sm font-medium text-gray-900">
              {formatCurrency(item.product.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      {/* Order Totals */}
      <div className="border-t border-gray-200 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-gray-900">{formatCurrency(cart.total)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="text-gray-900">
            {shipping === 0 ? 'Free' : formatCurrency(shipping)}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax (VAT 15%)</span>
          <span className="text-gray-900">{formatCurrency(tax)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between text-base font-semibold">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">{formatCurrency(finalTotal)}</span>
          </div>
        </div>
      </div>

      {/* Delivery Information */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <Truck className="h-4 w-4 mr-2 text-green-500" />
          <span>
            {shipping === 0 ? 'Free delivery' : 'Standard delivery'}
          </span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2 text-blue-500" />
          <span>Estimated delivery: 2-3 business days</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Shield className="h-4 w-4 mr-2 text-purple-500" />
          <span>Secure checkout</span>
        </div>
      </div>

      {/* Free Shipping Notice */}
      {cart.total < 750 && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm text-blue-700">
            Add {formatCurrency(750 - cart.total)} more for free shipping!
          </p>
        </div>
      )}
    </div>
  );
}