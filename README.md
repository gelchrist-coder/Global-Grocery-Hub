# Global Grocery Hub

A modern e-commerce website specializing in authentic UK imported goods with guest checkout functionality.

## About

Global Grocery Hub brings authentic British products to Ghana, featuring:
- **UK Biscuits**: McVities Digestives, Hobnobs, and more
- **Dairy Products**: Premium UK milk and dairy items  
- **Pantry Staples**: Rice, cooking oils, cereals
- **Condiments**: HP Brown Sauce, Bisto Gravy, and British favorites
- **Canned Goods**: Princes Sardines and quality preserved foods
- **Desserts**: Ambrosia rice pudding and sweet treats
- **Hot Drinks**: Cadbury drinking chocolate and more

## Features

- 🛒 Complete shopping cart with persistent storage
- 🔍 Product search and filtering by category
- 📱 Mobile-first responsive design
- 💳 Multi-step guest checkout process
- 🚚 Order tracking and confirmation
- ⭐ Product ratings and reviews
- 🏷️ Category-based filtering for UK goods
- 💰 Ghana Cedis pricing with VAT calculations
- 🇬🇧 Authentic UK imported products only

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Local Storage**: Cart persistence

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── checkout/          # Checkout page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── CartSlideOver.tsx  # Shopping cart sidebar
│   ├── CheckoutSteps.tsx  # Checkout progress indicator
│   ├── Header.tsx         # Site header with navigation
│   ├── OrderConfirmation.tsx # Order success page
│   ├── OrderSummary.tsx   # Order total calculations
│   ├── PaymentForm.tsx    # Payment information form
│   ├── ProductCard.tsx    # Individual product display
│   └── ShippingForm.tsx   # Shipping information form
├── context/               # React Context providers
│   └── CartContext.tsx    # Shopping cart state management
├── data/                  # Static data and mock products
│   └── products.ts        # Sample product catalog
└── types/                 # TypeScript type definitions
    └── index.ts           # Application interfaces
```

## Features Overview

### Shopping Experience
- Browse products with high-quality images
- Filter by category and sort by various criteria
- Search functionality across product names and descriptions
- Add items to cart with quantity selection
- Real-time cart updates with persistent storage

### Checkout Process
1. **Shipping Information**: Customer details and delivery address
2. **Payment Information**: Credit card details with validation
3. **Order Review**: Final confirmation before placing order
4. **Order Confirmation**: Success page with tracking information

### Design Highlights
- Clean, modern interface with smooth animations
- Mobile-responsive design that works on all devices
- Accessible forms with proper validation and error handling
- Professional color scheme with primary blue and neutral grays
- Intuitive navigation and user experience

## Customization

### Adding Products
Edit `src/data/products.ts` to add new products or modify existing ones.

### Styling
The project uses Tailwind CSS with a custom color palette defined in `tailwind.config.js`.

### Features
Extend functionality by adding new components in the `src/components/` directory and updating the cart context as needed.

## Deployment

The project is ready for deployment on platforms like Vercel, Netlify, or any other hosting service that supports Next.js.

```bash
npm run build
npm start
```

## License

This project is for demonstration purposes.