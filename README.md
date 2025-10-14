# Sanad E-Commerce Project

## Overview
Sanad is a modern, responsive e-commerce web application built with React and TypeScript. It provides a seamless shopping experience with features like user authentication, product browsing, cart management, wishlist, and more. The app integrates with external APIs for product data and uses a mock backend for additional functionalities.

## Features
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices.
- **User Authentication**: Secure login and signup with form validation.
- **Product Management**: Browse products, search functionality, view product details, and manage categories.
- **Cart and Wishlist**: Add/remove items from cart and wishlist with persistent storage.
- **User Profile**: Manage account, view orders, cancellations, and reviews.
- **Internationalization**: Support for multiple languages (English and Arabic).
- **Search Functionality**: Real-time search with suggestions and popular products.
- **Flash Sales and Promotions**: Timed sales sections on the home page.
- **Newsletter Subscription**: Footer with email subscription.
- **Social Media Integration**: Links to social platforms.
- **Loading States and Modals**: Smooth UX with loading indicators and confirmation modals.

## Technologies Used
- **Frontend**:
  - React 19 with TypeScript
  - React Router DOM for client-side routing
  - TanStack React Query for data fetching and caching
  - React Hook Form with Yup for form validation
  - Material-UI (MUI) for UI components
  - Swiper for carousels
  - React Countdown for timers
  - Axios for HTTP requests
  - React Toastify for notifications
  - SweetAlert2 for modals
- **Styling**:
  - CSS Modules and global CSS
  - Responsive design with media queries
- **Build Tool**:
  - Vite for fast development and building
- **Mock Backend**:
  - JSON Server for simulating API endpoints
- **Development Tools**:
  - ESLint for code linting
  - Prettier for code formatting
  - TypeScript for type safety

## Project Structure
```
sanad/
├── public/                          # Static assets
│   └── vite.svg
├── src/
│   ├── App.css                      # Global styles
│   ├── App.tsx                      # Main app component
│   ├── index.css                    # Base styles
│   ├── main.tsx                     # Entry point
│   ├── assets/                      # Images and icons
│   │   └── images/
│   ├── features/                    # Feature-based modules
│   │   ├── auth/                    # Authentication
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── routes/
│   │   │   └── services/
│   │   ├── product/                 # Product-related
│   │   └── profile/                 # User profile
│   ├── lib/                         # Utilities and services
│   │   ├── api.ts                   # API functions
│   │   └── queryClient.ts           # React Query client
│   ├── routes/                      # Routing configuration
│   │   ├── index.ts
│   │   └── provider.tsx
│   ├── shared/                      # Shared components and layouts
│   │   ├── components/              # Reusable components
│   │   ├── context/                 # React contexts
│   │   ├── hooks/                   # Custom hooks
│   │   ├── layout/                  # Layout components (navbar, footer)
│   │   ├── locales/                 # Translation files
│   │   ├── pages/                   # Page components
│   │   ├── styles/                  # Shared styles
│   │   ├── types/                   # TypeScript types
│   │   └── utilities/               # Utility functions
│   └── styles/                      # Additional styles
├── db.json                          # Mock data for JSON Server
├── eslint.config.js                 # ESLint configuration
├── index.html                       # HTML template
├── package.json                     # Dependencies and scripts
├── README.md                        # This file
├── tsconfig.app.json                # TypeScript config for app
├── tsconfig.json                    # TypeScript config
├── tsconfig.node.json               # TypeScript config for Node
├── vite.config.ts                   # Vite configuration
└── yarn.lock                        # Yarn lock file
```

## Setup and Installation

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd sanad
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the mock backend** (optional, for additional API endpoints):
   ```bash
   npm run server
   # This starts JSON Server on http://localhost:3001
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The app will be available at `http://localhost:5173` (default Vite port).

5. **Build for production**:
   ```bash
   npm run build
   # or
   yarn build
   ```

6. **Preview production build**:
   ```bash
   npm run preview
   # or
   yarn preview
   ```

## Usage
- **Home Page**: Browse featured products, flash sales, and categories.
- **Search**: Use the search bar in the navbar to find products.
- **Authentication**: Sign up or log in to access user-specific features.
- **Cart and Wishlist**: Add items to cart or wishlist from product pages.
- **Profile**: View and manage your account details, orders, etc.
- **Checkout**: Proceed to checkout from the cart page.

## API Integration
- **Product Data**: Fetched from https://api.escuelajs.co/api/v1/products
- **Mock API**: Uses JSON Server with db.json for additional endpoints (e.g., user data, orders).
- **Authentication**: Simulated with localStorage; in production, integrate with a real auth service.

## Environment Variables
Create a `.env` file in the root directory for environment-specific settings (if needed):
```
VITE_API_BASE_URL=https://api.escuelajs.co/api/v1
```

## Testing
- Run linting: `npm run lint`
- Format code: `npm run format`

## Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service (e.g., Vercel, Netlify, AWS S3).

## Contributing
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a pull request.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Contact
For questions or support, please open an issue on GitHub or contact the maintainers.

## Screenshots
- Add screenshots here if available (e.g., home page, product details, cart).

## Changelog
- v1.0.0: Initial release with core e-commerce features.
# FinalSanad
# Sanad-IXcoders
