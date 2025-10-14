import { createHashRouter, RouterProvider, Outlet, Navigate } from "react-router";
import { authRoutes } from '../features/auth/routes'
import NotFoundPage from '../shared/pages/not-found-page'
import ContactPage from '../shared/pages/contact-page'
import AboutPage from '../shared/pages/about-page'
import HomePage from '../shared/pages/home-page'
import AllProductsPage from '../shared/pages/all-products'
import CartPage from '../shared/pages/cart-page'
import WishlistPage from '../shared/pages/wishlist-page'
import CategoryProducts from '../shared/pages/category-products'
import DefaultLayout from '../shared/layout/default-layout';
import CheckoutPage from "../shared/pages/checkout-page";
import Details from "../shared/pages/details";
import ScrollToTop from '../shared/components/scroll-to-top';



const routes = [
    {
        path: '/',
        element: <DefaultLayout><ScrollToTop /><Outlet /></DefaultLayout>,
        children: [
            { index: true, element: <Navigate to="/home" replace /> },
            ...authRoutes,
            {
                path: '/home',
                element: <HomePage />,
            },
            {
                path: '/profile',
                element: <NotFoundPage />
            },
            {
                path: '/orders',
                element: <NotFoundPage />
            },
            {
                path: '/cancellations',
                element: <NotFoundPage />
            },
            {
                path: '/reviews',
                element: <NotFoundPage />
            },
            {
                path: '/contact',
                element: <ContactPage />,
            },
            {
                path: '/about',
                element: <AboutPage />,
            },
            {
                path: '/cart',
                element: <CartPage />,
            },
            {
                path: '/checkout',
                element: <CheckoutPage />,
            },
            {
                path: '/all-products',
                element: <AllProductsPage />,
            },
             {
                path: '/details/:productId',
                element: <Details />,
            },
            {
                path: '/wishlist',
                element: <WishlistPage />,
            },
            {
                path: '/category/:categoryId',
                element: <CategoryProducts />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            }
        ]
    }
]

const router = createHashRouter(routes);

export function AppRouterProvider() {
    return (
        <RouterProvider router={router} />
    )
}
