import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { ProductProvider } from '@/context/ProductContext'
import { ReviewsProvider } from '@/context/ReviewsContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { ComparisonProvider } from '@/context/ComparisonContext'
import { AdminAuthProvider } from '@/contexts/AdminAuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Global Grocery Hub - Authentic UK Products in Ghana',
  description: 'Shop authentic UK imported goods in Ghana. Biscuits, condiments, cereals, rice, oils and traditional British favorites delivered to your door.',
  keywords: 'UK imports, British products, biscuits, condiments, cereals, Ghana, delivery, authentic',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AdminAuthProvider>
          <ProductProvider>
            <CartProvider>
              <ReviewsProvider>
                <WishlistProvider>
                  <ComparisonProvider>
                    {children}
                  </ComparisonProvider>
                </WishlistProvider>
              </ReviewsProvider>
            </CartProvider>
          </ProductProvider>
        </AdminAuthProvider>
      </body>
    </html>
  )
}