import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import './wishlist-page.css';
import deletee from "../../assets/images/icon-delete.svg";

import Loader from '../components/loader';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Navigation } from 'swiper/modules';
import wishlistIcon from'../../../src/assets/images/Vector (9).svg';
import view from '../../../src/assets/images/Group (1).svg';

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

const WishlistPage: React.FC = () => {
  const { wishlistItems, removeFromWishlist, addToCart, cartItems, toggleWishlist } = useCart();
  const [loading, setLoading] = useState(true);
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then(res => res.json())
      .then((data: Product[]) => {
        const cleanProducts = data.filter(
          p => p.images && p.images.length > 0 && p.images[0]?.startsWith('https') && !p.images[0]?.includes('placeimg.com')
        ).slice(0, 10);
        setSuggestedProducts(cleanProducts);
      })
      .catch(err => console.error(err));
  }, []);

  const getSimulatedRating = (id: number) => {
    const ratings = [4.5, 4.2, 4.0, 4.8, 3.9];
    const reviewCounts = [88, 75, 99, 105, 60];
    const ratingValue = ratings[id % ratings.length];
    let stars = "";
    const fullStar = "★";
    const emptyStar = "☆";
    for (let i = 0; i < 5; i++) {
      stars += i < Math.floor(ratingValue) ? fullStar : emptyStar;
    }
    return {
      ratingStars: stars,
      reviewCount: `(${reviewCounts[id % reviewCounts.length]})`,
    };
  };

  const getSimulatedPrice = (price: number, id: number) => {
    const discounts = [40, 35, 30, 25];
    const discount = discounts[id % discounts.length];
    const oldPrice = Math.round(price / (1 - discount / 100));
    return { discount, oldPrice };
  };

  if (loading) {
    return <Loader message="Loading Wishlist..." />;
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <nav className="breadcrumb">
          <Link to="/home">Home</Link> / <span>Wishlist</span>
        </nav>
        <div className="empty-wishlist">
          <h2>Your wishlist is empty</h2>
          <Link to="/all-products">
            <button className="continue-shopping-btn">Continue Shopping</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <nav className="breadcrumb">
        <Link to="/home">Home</Link> / <span>Wishlist ({wishlistItems.length})</span>
      </nav>

      <div className="wishlist-header">
        <h1>Wishlist ({wishlistItems.length})</h1>
        <button
          className="move-all-btn"
          onClick={() => {
            wishlistItems.forEach(item => {
              if (!cartItems.some(cartItem => cartItem.id === item.id)) {
                addToCart(item);
              }
            });
            toast.success('All items moved to cart');
          }}
        >
          Move All To Bag
        </button>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map(item => (
          <div key={item.id} className="wishlist-item">
            <div className="product-image-container">
              <div className="discount-badge">-35%</div>
              
              <button 
                className="remove-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  removeFromWishlist(item.id);
                  toast.info('Removed from wishlist');
                }}
                
              >
                <img src={deletee} alt="" />
              </button>
             
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="product-img"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkwIiBoZWlnaHQ9IjE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";
                }}
              />
              <button 
                className={`add-to-cart-btn ${cartItems.some(cartItem => cartItem.id === item.id) ? 'in-cart' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const isInCart = cartItems.some(cartItem => cartItem.id === item.id);
                  if (!isInCart) {
                    addToCart(item);
                    toast.success('Added to cart');
                  }
                }}
                disabled={cartItems.some(cartItem => cartItem.id === item.id)}
              >
                {cartItems.some(cartItem => cartItem.id === item.id) ? 'In Cart' : 'Add To Cart'}
              </button>
            </div>
            <h3 className="product-title">{item.title}</h3>
            <p className="product-price">${item.price}</p>
          </div>
        ))}
      </div>

      {/* Suggested Products Section */}
      <div className="suggested-products-section">
        <div className="suggested-header">
          <div className="timer-header-top">
            <div className="color-red"></div>
            <p>Just For You</p>
          </div>
          <Link to="/all-products">
            <button className="see-all-btn">See All</button>
          </Link>
        </div>
        
        <div className="products-swiper-container">
          <Swiper
            modules={[A11y, Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={4}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              1440: { slidesPerView: 5, spaceBetween: 30 },
              1200: { slidesPerView: 4, spaceBetween: 25 },
              992: { slidesPerView: 3, spaceBetween: 20 },
              640: { slidesPerView: 2, spaceBetween: 15 },
              0: { slidesPerView: 1, spaceBetween: 10 },
            }}
          >
          {suggestedProducts.map((product: Product) => {
              const { discount, oldPrice } = getSimulatedPrice(product.price, product.id);
              const { ratingStars, reviewCount } = getSimulatedRating(product.id);

              return (
                <SwiperSlide key={product.id}>
                  <div className="home-product-card">
                    <div className="product-image-container">
                      <span className="discount-badge">-{discount}%</span>
                      <div className="action-icons">
                        <span
                          className={`action-icon heart-icon ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`}
                          onClick={() => {
                            toggleWishlist(product);
                          }}
                        >
                          <img src={wishlistIcon} alt="" />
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
                        className={`add-to-cart-btn ${cartItems.some(cartItem => cartItem.id === product.id) ? 'in-cart' : ''}`}
                        onClick={() => {
                          const isInCart = cartItems.some(cartItem => cartItem.id === product.id);
                          if (!isInCart) {
                            addToCart(product);
                          }
                        }}
                        disabled={cartItems.some(cartItem => cartItem.id === product.id)}
                      >
                        {cartItems.some(cartItem => cartItem.id === product.id) ? 'In Cart' : 'Add To Cart'}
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
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;