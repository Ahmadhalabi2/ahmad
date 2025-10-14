import React from 'react';
import './all-products.css';
import { Link } from 'react-router-dom';
import wishlist from'../../../src/assets/images/Vector (9).svg';
import view from '../../../src/assets/images/Group (1).svg';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import Loader from '../components/loader';
import { useProducts } from '../../lib/api';
import type { Product } from '../../lib/api';

const getSimulatedRating = (id: number) => {
    const ratings = [4.5, 4.2, 4.0, 4.8, 3.9];
    const reviewCounts = [88, 75, 99, 105, 60];
    const ratingValue = ratings[id % ratings.length];
    let stars = '';
    const fullStar = '★';
    const emptyStar = '☆';
    for (let i = 0; i < 5; i++) {
        stars += i < Math.floor(ratingValue) ? fullStar : emptyStar;
    }
    return {
        ratingStars: stars,
        reviewCount: `(${reviewCounts[id % reviewCounts.length]})`
    };
};

const getSimulatedPrice = (price: number, id: number) => {
    const discounts = [40, 35, 30, 25];
    const discount = discounts[id % discounts.length];
    const oldPrice = Math.round(price / (1 - discount / 100));
    return {
        discount: discount,
        oldPrice: oldPrice
    };
};

const AllProductsPage: React.FC = () => {
    const { data: productsData, isLoading } = useProducts();
    const { addToCart, toggleWishlist, wishlistItems, cartItems, removeFromCart } = useCart();

    if (isLoading) {
        return <Loader message="Loading All Products..." />;
    }

    const products = (productsData || []).filter((p: Product) => p.images && p.images.length > 0 && p.images[0]?.startsWith('https') && !p.images[0]?.includes('placeimg.com'));

    return (
        <div className="page-layout-container">
             <nav className="breadcrumb">
                          <Link to="/home">Home</Link> / <span>All Products</span>
                        </nav>
            {/* <h1><FormattedMessage id="allproducts.title" /></h1> */}
            <div className="products-grid">
                {products.map((product: Product) => {
                    const { discount, oldPrice } = getSimulatedPrice(product.price, product.id);
                    const { ratingStars, reviewCount } = getSimulatedRating(product.id);

                    return (
                        <div key={product.id} className="product-card">
                            <div className="product-image-container">
                                <span className="discount-badge">-{discount}%</span>
                                <div className="action-icons">
                                    <span 
                                      className={`action-icon heart-icon ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`}
                                      onClick={() => {
                                        const isInWishlist = wishlistItems.some(item => item.id === product.id);
                                        toggleWishlist({ id: product.id, title: product.title, price: product.price, images: product.images });
                                        toast[isInWishlist ? 'error' : 'success'](isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
                                      }}
                                    >
                                      <img src={wishlist} alt="" />
                                    </span>
                                    <Link to={`/details/${product.id}`} className="action-icon eye-icon">
                                        <img src={view} alt="" />
                                    </Link>
                                </div>
                                <img
                                    src={product.images?.[0]}
                                    alt={product.title}
                                    className="product-img"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";
                                    }}
                                />
                                <button 
                                  className={`add-to-cart-btn ${cartItems.some(item => item.id === product.id) ? 'in-cart' : ''}`}
                                  onClick={() => {
                                    const isInCart = cartItems.some(item => item.id === product.id);
                                    if (isInCart) {
                                      removeFromCart(product.id);
                                      toast.info('Removed from cart');
                                    } else {
                                      addToCart({ id: product.id, title: product.title, price: product.price, images: product.images });
                                      toast.success('Added to cart');
                                    }
                                  }}
                                >
                                  {cartItems.some(item => item.id === product.id) ? 'Remove From Cart' : 'Add To Cart'}
                                </button>
                            </div>
                            <h3 className="product-title">{product.title}</h3>
                            <div className="price-box">
                                <p className="product-price">${product.price}</p>
                                <p className="old-price">${oldPrice}</p>
                            </div>
                            <div className="rating">
                                <span className="stars">{ratingStars}</span>
                                <p className="review-count">{reviewCount}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AllProductsPage;
