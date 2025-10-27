'use client';

import { useState } from 'react';
import { PaymentInfo, ShippingInfo } from '@/types';
import { ArrowLeft, CreditCard } from 'lucide-react';

interface PaymentFormProps {
  initialData: PaymentInfo;
  shippingInfo: ShippingInfo;
  onSubmit: (data: PaymentInfo) => void;
  onBack: () => void;
}

export default function PaymentForm({ initialData, shippingInfo, onSubmit, onBack }: PaymentFormProps) {
  const [formData, setFormData] = useState<PaymentInfo>(initialData);
  const [errors, setErrors] = useState<Partial<PaymentInfo>>({});
  const [useSameAddress, setUseSameAddress] = useState(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('billingAddress.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        billingAddress: {
          ...prev.billingAddress,
          [field]: value
        }
      }));
    } else {
      let processedValue = value;
      
      // Format card number with spaces
      if (name === 'cardNumber') {
        processedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
        if (processedValue.length > 19) processedValue = processedValue.substring(0, 19);
      }
      
      // Format expiry date
      if (name === 'expiryDate') {
        processedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d{2})/, '$1/$2');
        if (processedValue.length > 5) processedValue = processedValue.substring(0, 5);
      }
      
      // Format CVV
      if (name === 'cvv') {
        processedValue = value.replace(/\D/g, '');
        if (processedValue.length > 4) processedValue = processedValue.substring(0, 4);
      }
      
      setFormData(prev => ({ ...prev, [name]: processedValue }));
    }
    
    // Clear error when user starts typing
    if (errors[name as keyof PaymentInfo]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleUseSameAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUseSameAddress(e.target.checked);
    if (e.target.checked) {
      setFormData(prev => ({
        ...prev,
        billingAddress: {
          address: shippingInfo.address,
          city: shippingInfo.city,
          state: shippingInfo.state,
          zipCode: shippingInfo.zipCode,
          country: shippingInfo.country,
        }
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PaymentInfo> = {};

    if (!formData.cardNumber.replace(/\s/g, '')) newErrors.cardNumber = 'Card number is required';
    else if (formData.cardNumber.replace(/\s/g, '').length < 13) newErrors.cardNumber = 'Card number is invalid';
    
    if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
    else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) newErrors.expiryDate = 'Expiry date format is invalid';
    
    if (!formData.cvv) newErrors.cvv = 'CVV is required';
    else if (formData.cvv.length < 3) newErrors.cvv = 'CVV is invalid';
    
    if (!formData.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';

    if (!useSameAddress) {
      if (!formData.billingAddress.address.trim()) {
        newErrors.billingAddress = { ...newErrors.billingAddress, address: 'Address is required' };
      }
      if (!formData.billingAddress.city.trim()) {
        newErrors.billingAddress = { ...newErrors.billingAddress, city: 'City is required' };
      }
      if (!formData.billingAddress.state.trim()) {
        newErrors.billingAddress = { ...newErrors.billingAddress, state: 'State is required' };
      }
      if (!formData.billingAddress.zipCode.trim()) {
        newErrors.billingAddress = { ...newErrors.billingAddress, zipCode: 'ZIP code is required' };
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Payment Information
        </h2>
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shipping</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Payment Method
          </label>
          <div className="flex items-center space-x-4 p-4 border border-gray-300 rounded-lg">
            <CreditCard className="h-6 w-6 text-gray-400" />
            <div>
              <p className="font-medium text-gray-900">Credit/Debit Card</p>
              <p className="text-sm text-gray-500">Visa, Mastercard, American Express</p>
            </div>
          </div>
        </div>

        {/* Card Information */}
        <div className="space-y-4">
          <div>
            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Card Number *
            </label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 ${
                errors.cardNumber ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.cardNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                Expiry Date *
              </label>
              <input
                type="text"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                placeholder="MM/YY"
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 ${
                  errors.expiryDate ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.expiryDate && (
                <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>
              )}
            </div>

            <div>
              <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                CVV *
              </label>
              <input
                type="text"
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 ${
                  errors.cvv ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.cvv && (
                <p className="mt-1 text-sm text-red-600">{errors.cvv}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="nameOnCard" className="block text-sm font-medium text-gray-700 mb-1">
              Name on Card *
            </label>
            <input
              type="text"
              id="nameOnCard"
              name="nameOnCard"
              value={formData.nameOnCard}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 ${
                errors.nameOnCard ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.nameOnCard && (
              <p className="mt-1 text-sm text-red-600">{errors.nameOnCard}</p>
            )}
          </div>
        </div>

        {/* Billing Address */}
        <div>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="useSameAddress"
              checked={useSameAddress}
              onChange={handleUseSameAddressChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="useSameAddress" className="ml-2 text-sm text-gray-700">
              Billing address is the same as shipping address
            </label>
          </div>

          {!useSameAddress && (
            <div className="space-y-4 border-t border-gray-200 pt-4">
              <h3 className="text-lg font-medium text-gray-900">Billing Address</h3>
              
              <div>
                <label htmlFor="billingAddress.address" className="block text-sm font-medium text-gray-700 mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  id="billingAddress.address"
                  name="billingAddress.address"
                  value={formData.billingAddress.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="billingAddress.city" className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    id="billingAddress.city"
                    name="billingAddress.city"
                    value={formData.billingAddress.city}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label htmlFor="billingAddress.state" className="block text-sm font-medium text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    id="billingAddress.state"
                    name="billingAddress.state"
                    value={formData.billingAddress.state}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label htmlFor="billingAddress.zipCode" className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    id="billingAddress.zipCode"
                    name="billingAddress.zipCode"
                    value={formData.billingAddress.zipCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full btn-primary"
          >
            Continue to Review
          </button>
        </div>
      </form>
    </div>
  );
}