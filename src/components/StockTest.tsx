'use client';

import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductContext';

export default function StockTest() {
  const { products } = useProducts();
  const { cart, getAvailableStock, canAddToCart, addToCart } = useCart();

  const testStock = () => {
    console.log('Stock Test Results:');
    products.forEach(product => {
      const inCart = cart.find(item => item.id === product.id)?.quantity || 0;
      const available = getAvailableStock(product);
      const canAdd = canAddToCart(product, 1);
      
      console.log(`${product.name}:`);
      console.log(`  Stock: ${product.stock}`);
      console.log(`  In Cart: ${inCart}`);
      console.log(`  Available: ${available}`);
      console.log(`  Can Add More: ${canAdd}`);
      console.log('---');
    });
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Stock Management Test</h3>
      <button 
        onClick={testStock}
        className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
      >
        Test Stock Levels (Check Console)
      </button>
      
      <div className="mt-4 space-y-2">
        {products.map(product => (
          <div key={product.id} className="flex items-center justify-between bg-white p-2 rounded">
            <div>
              <span className="font-medium">{product.name}</span>
              <span className="ml-2 text-sm text-gray-600">
                Stock: {product.stock} | In Cart: {cart.find(item => item.id === product.id)?.quantity || 0}
              </span>
            </div>
            <button
              onClick={() => addToCart(product)}
              disabled={!canAddToCart(product, 1)}
              className="bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}