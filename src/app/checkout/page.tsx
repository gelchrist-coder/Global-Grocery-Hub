'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ShippingInfo, PaymentInfo, CheckoutStep } from '@/types';
import CheckoutSteps from '@/components/CheckoutSteps';
import ShippingForm from '@/components/ShippingForm';
import PaymentForm from '@/components/PaymentForm';
import OrderSummary from '@/components/OrderSummary';
import OrderConfirmation from '@/components/OrderConfirmation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Ghana',
  });
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    billingAddress: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Ghana',
    },
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const steps: CheckoutStep[] = [
    {
      id: 1,
      title: 'Shipping',
      description: 'Enter your delivery address',
      completed: currentStep > 1,
      current: currentStep === 1,
    },
    {
      id: 2,
      title: 'Payment',
      description: 'Enter payment details',
      completed: currentStep > 2,
      current: currentStep === 2,
    },
    {
      id: 3,
      title: 'Review',
      description: 'Review your order',
      completed: orderPlaced,
      current: currentStep === 3 && !orderPlaced,
    },
  ];

  // Redirect if cart is empty
  if (cart.items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some items to your cart before checking out.</p>
          <Link
            href="/"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (data: ShippingInfo) => {
    setShippingInfo(data);
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (data: PaymentInfo) => {
    setPaymentInfo(data);
    setCurrentStep(3);
  };

  const handlePlaceOrder = async () => {
    // Simulate order processing
    const newOrderId = `GGH-${Date.now()}`;
    setOrderId(newOrderId);
    setOrderPlaced(true);
    
    // Clear cart after successful order
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  if (orderPlaced) {
    return (
      <OrderConfirmation
        orderId={orderId}
        shippingInfo={shippingInfo}
        items={cart.items}
        total={cart.total}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shopping</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        {/* Checkout Steps */}
        <CheckoutSteps steps={steps} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <ShippingForm
                initialData={shippingInfo}
                onSubmit={handleShippingSubmit}
              />
            )}
            {currentStep === 2 && (
              <PaymentForm
                initialData={paymentInfo}
                shippingInfo={shippingInfo}
                onSubmit={handlePaymentSubmit}
                onBack={() => setCurrentStep(1)}
              />
            )}
            {currentStep === 3 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Review Your Order
                </h2>
                
                {/* Shipping Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Shipping Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium">
                      {shippingInfo.firstName} {shippingInfo.lastName}
                    </p>
                    <p className="text-gray-600">{shippingInfo.email}</p>
                    <p className="text-gray-600">{shippingInfo.phone}</p>
                    <p className="text-gray-600 mt-2">
                      {shippingInfo.address}<br />
                      {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}<br />
                      {shippingInfo.country}
                    </p>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Payment Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium">{paymentInfo.nameOnCard}</p>
                    <p className="text-gray-600">
                      **** **** **** {paymentInfo.cardNumber.slice(-4)}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="btn-secondary flex-1"
                  >
                    Back to Payment
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="btn-primary flex-1"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary cart={cart} />
          </div>
        </div>
      </div>
    </div>
  );
}