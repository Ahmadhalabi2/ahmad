import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./home-page.css";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import rightArrow from "../../assets/images/icons arrow-right.svg";
import arrowIcon from "../../assets/images/Vector (7).svg";
import appleLogo from "../../assets/images/1200px-Apple_gray_logo 1.svg";
import iphoneImage from "../../assets/images/hero_endframe__cvklg0xk3w6e_large 2.png";
import iphoneImage2 from "../../assets/images/4f1b6a62e724976c60e50e09ed996409.png";
import iphoneImage3 from "../../assets/images/iPhone-14-Pro-Transparent-Image.png";
import point from "../../../src/assets/images/Semiclone.svg";
import right from '../../../src/assets/images/icons arrow-right (1).svg';
import left from '../../../src/assets/images/icons_arrow-left.svg';
import wishlist from'../../../src/assets/images/Vector (9).svg';
import view from '../../../src/assets/images/Group (1).svg';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import Countdown from 'react-countdown';
import onenew from '../../../src/assets/images/Services (4).svg'; 
import twonew from '../../../src/assets/images/Services (5).svg'; 
import threenew from '../../../src/assets/images/Services (6).svg'; 
import jbl from '../../assets/images/JBL_BOOMBOX_2_HERO_020_x1 (1) 1.png';
import PlayStation from '../../assets/images/ps5-slim-goedkope-playstation_large 1.png';
import women from '../../assets/images/attractive-woman-wearing-hat-posing-black-background 1.png';
import Speakers from '../../assets/images/69-694768_amazon-echo-png-clipart-transparent-amazon-echo-png 1.png';
import Perfume from '../../assets/images/652e82cd70aa6522dd785109a455904c.png';
import Loader from '../components/loader';
import ScrollToTopButton from '../components/scroll-to-top/ScrollToTopButton';
import { useProducts, useCategories } from '../../lib/api';
import type { Product, Category } from '../../lib/api';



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
  return {
    discount: discount,
    oldPrice: oldPrice,
  };
};

const getProductBadge = (id: number) => {
  const badges = ['NEW', null, null, 'NEW', null, null, 'NEW', null];
  return badges[id % badges.length];
};

const HomePage: React.FC = () => {
  // Use React Query hooks for products and categories
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories();

  const [swiperReady, setSwiperReady] = useState(false);

  // Ref for Products Swiper
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  // Ref for Categories Swiper
  const categoryPrevRef = useRef<HTMLButtonElement | null>(null);
  const categoryNextRef = useRef<HTMLButtonElement | null>(null);
  const categorySwiperRef = useRef<SwiperType | null>(null);

  // Ref for Explore Products Swiper
  const explorePrevRef = useRef<HTMLButtonElement | null>(null);
  const exploreNextRef = useRef<HTMLButtonElement | null>(null);
  const exploreSwiperRef = useRef<SwiperType | null>(null);

  const { addToCart, toggleWishlist, wishlistItems, cartItems, removeFromCart } = useCart();

  // Set products and categories from React Query data
  const products = (productsData || []).filter(
    (p: Product) => p.images && p.images.length > 0 && p.images[0]?.startsWith("https") && !p.images[0]?.includes("placeimg.com")
  ).slice(0, 15);
  const categories = (categoriesData || []).slice(0, 8).map((cat: Category) => ({
    ...cat,
    image: cat.image || "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5DYXRlZ29yeTwvdGV4dD48L3N2Zz4=",
  }));

  // Set swiper ready after data loads
  useEffect(() => {
    if (!productsLoading && !categoriesLoading) {
      setSwiperReady(true);
    }
  }, [productsLoading, categoriesLoading]);

  // Update Products Swiper Navigation
  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      const swiperInstance = swiperRef.current;
      if (
        swiperInstance.params.navigation &&
        typeof swiperInstance.params.navigation === "object"
      ) {
        swiperInstance.params.navigation.prevEl = prevRef.current;
        swiperInstance.params.navigation.nextEl = nextRef.current;
        swiperInstance.navigation.init();
        swiperInstance.navigation.update();
      }
    }
  }, [swiperReady, products]);

  // Update Categories Swiper Navigation
  useEffect(() => {
    if (categorySwiperRef.current && categoryPrevRef.current && categoryNextRef.current) {
      const swiperInstance = categorySwiperRef.current;
      if (
        swiperInstance.params.navigation &&
        typeof swiperInstance.params.navigation === "object"
      ) {
        swiperInstance.params.navigation.prevEl = categoryPrevRef.current;
        swiperInstance.params.navigation.nextEl = categoryNextRef.current;
        swiperInstance.navigation.init();
        swiperInstance.navigation.update();
      }
    }
  }, [categories]);

  // Update Explore Products Swiper Navigation
  useEffect(() => {
    if (exploreSwiperRef.current && explorePrevRef.current && exploreNextRef.current) {
      const swiperInstance = exploreSwiperRef.current;
      if (
        swiperInstance.params.navigation &&
        typeof swiperInstance.params.navigation === "object"
      ) {
        swiperInstance.params.navigation.prevEl = explorePrevRef.current;
        swiperInstance.params.navigation.nextEl = exploreNextRef.current;
        swiperInstance.navigation.init();
        swiperInstance.navigation.update();
      }
    }
  }, [products]);

  return (
    <div className="page-layout-container">
      {/* ---------------------------------
          Sidebar & Hero Banner
      --------------------------------- */}
      <nav className="sidebar-navigation">
        <ul>
          <li>
            <p>Woman's Fashion</p>
            <img className="icon" src={arrowIcon} alt="Arrow" />
          </li>
          <li>
            <p>Men's Fashion</p>
            <img className="icon" src={arrowIcon} alt="Arrow" />
          </li>
          <li>
            <p>Electronics</p>
          </li>
          <li>
            <p>Home & Lifestyle</p>
          </li>
          <li>
            <p>Medicine</p>
          </li>
          <li>
            <p>Sports & Outdoor</p>
          </li>
          <li>
            <p>Baby's & Toys</p>
          </li>
          <li>
            <p>Groceries & Pets</p>
          </li>
          <li>
            <p>Health & Beauty</p>
          </li>
        </ul>
      </nav>
      <div className="hero-banner-container">
        <div className="hero-content">
          <div className="series-info">
            <img className="apple-logo" src={appleLogo} alt="Apple Logo" />
            <p className="series-text">iPhone 14 Series</p>
          </div>
          <h1 className="banner-title">Up to 10% off Voucher</h1>
          <div className="shop-link">
            <a href="/shop" className="shop-text">
              Shop Now
            </a>
            <img src={rightArrow} alt="Right Arrow" />
          </div>
        </div>
        <Swiper
          modules={[A11y, Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 1000, disableOnInteraction: false }}
        >
          <SwiperSlide>
            <div className="swiper-slide-content">
              <img src={iphoneImage} alt="iPhone 14 Series" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="swiper-slide-content">
              <img className="iphone1" src={iphoneImage2} alt="iPhone 13" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="swiper-slide-content">
              <img className="iphone2" src={iphoneImage3} alt="Black iPhone" />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* ---------------------------------
          Flash Sales Section (Products)
      --------------------------------- */}
      <div className="flash-sales-section">
        <div className="timer-header-top">
          <div className="color-red"></div>
          <p>Today's</p>
        </div>
        <div className="timer-content-row">
          <h1>Flash Sales</h1>
          <div className="time-and-arrows">
            <div className="date">
              <Countdown
                date={Date.now() + 3 * 24 * 60 * 60 * 1000 + 23 * 60 * 60 * 1000 + 19 * 60 * 1000 + 56 * 1000}
                renderer={({ days, hours, minutes, seconds }) => (
                  <>
                    <div className="time-unit">
                      <h6>Days</h6>
                      <h1>{String(days).padStart(2, '0')}</h1>
                    </div>
                    <img className="point" src={point} alt="" />
                    <div className="time-unit">
                      <h6>Hours</h6>
                      <h1>{String(hours).padStart(2, '0')}</h1>
                    </div>
                    <img className="point" src={point} alt="" />
                    <div className="time-unit">
                      <h6>Minutes</h6>
                      <h1>{String(minutes).padStart(2, '0')}</h1>
                    </div>
                    <img className="point" src={point} alt="" />
                    <div className="time-unit">
                      <h6>Seconds</h6>
                      <h1>{String(seconds).padStart(2, '0')}</h1>
                    </div>
                  </>
                )}
              />
            </div>
            <div className="swiper-nav-buttons">
              <button
                ref={prevRef}
                className="custom-prev"
                aria-label="Previous"
              >
                <img src={left} alt="" />
              </button>
              <button ref={nextRef} className="custom-next" aria-label="Next">
                <img src={right} alt="" />
              </button>
            </div>
          </div>
        </div>
        <div className="products-swiper-container">
          {!swiperReady ? (
            <Loader message="Loading Products..." />
          ) : (
            <Swiper
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
              modules={[A11y, Autoplay, Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              loop={false}
              autoplay={{ delay: 1000, disableOnInteraction: true }}
              breakpoints={{
                1440: { slidesPerView: 5, spaceBetween: 30 },
                1200: { slidesPerView: 4, spaceBetween: 25 },
                992: { slidesPerView: 3, spaceBetween: 20 },
                640: { slidesPerView: 2, spaceBetween: 15 },
                0: { slidesPerView: 1, spaceBetween: 10 },
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
            >
              {products.map((product: Product) => {
                const { discount, oldPrice } = getSimulatedPrice(
                  product.price,
                  product.id
                );
                const { ratingStars, reviewCount } = getSimulatedRating(
                  product.id
                );
                return (
                  <SwiperSlide key={product.id}>
                    <div className="home-product-card">
                      <div className="product-image-container">
                        <span className="discount-badge">-{discount}%</span>
                        <div className="action-icons">
                          <span className={`action-icon heart-icon ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`} onClick={() => {
                            const isInWishlist = wishlistItems.some(item => item.id === product.id);
                            toggleWishlist(product);
                            if (isInWishlist) {
                              toast.error('Removed from wishlist');
                            } else {
                              toast.success('Added to wishlist');
                            }
                          }}><img src={wishlist} alt="" /></span>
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
                            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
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
                              addToCart(product);
                              toast.success('Added to cart');
                            }
                          }}
                        >
                          {cartItems.some(item => item.id === product.id) ? 'Remove from Cart' : 'Add To Cart'}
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
          )}
        </div>
        <div className="view-all-button-container">
          <Link to="/all-products">
            <button className="view-all-products-btn">View All Products</button>
          </Link>
        </div>
      </div>

      {/* ---------------------------------
          Browse By Category Section
      --------------------------------- */}
      <div className="flash-sales-section categories-section">
        <div className="timer-header-top">
          <div className="color-red"></div>
          <p>Categories</p>
        </div>
        <div className="timer-content-row">
          <h1>Browse By Category</h1>
          <div className="swiper-buttons">
            <button ref={categoryPrevRef} className="custom-prev" aria-label="Previous Category">
              <img src={left} alt="Previous" />
            </button>
            <button ref={categoryNextRef} className="custom-next" aria-label="Next Category">
              <img src={right} alt="Next" />
            </button>
          </div>
        </div>

        {/* Categories Swiper */}
        <div className="category-swiper-container">
          {categories.length === 0 ? (
            <Loader message="Loading Categories..." />
          ) : (
            <Swiper
                onSwiper={(swiper) => { categorySwiperRef.current = swiper; }}
                modules={[A11y, Autoplay, Navigation, Pagination]}
                spaceBetween={20}
                slidesPerView={4}
                navigation={{ 
                  prevEl: categoryPrevRef.current, 
                  nextEl: categoryNextRef.current 
                }}
                autoplay={{ delay: 1000, disableOnInteraction: true }}
                breakpoints={{
                  1440: { slidesPerView: 6 },
                  1200: { slidesPerView: 5 },
                  992: { slidesPerView: 4 },
                  640: { slidesPerView: 3 },
                  0: { slidesPerView: 2 },
                }}
            >
                {categories.map((category: Category) => (
                    <SwiperSlide key={category.id}>
                        <Link to={`/category/${category.id}`} className="category-link">
                            <div className="category-card">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="category-image"
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement;
                                      target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5DYXRlZ29yeTwvdGV4dD48L3N2Zz4=';
                                    }}
                                />
                                <p className="category-name">{category.name}</p>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
          )}
        </div>
        
      {/* ---------------------------------
          Best Selling Products Section
      --------------------------------- */}
      <div className="best-selling-section flash-sales-section">
        <div className="timer-header-top">
          <div className="color-red"></div>
          <p>This Month</p>
        </div>
        <div className="timer-content-row" style={{ justifyContent: 'space-between' }}>
          <h1>Best Selling Products</h1>
          <Link to="/all-products">
            <button className="view-all-products-btn">View All</button>
          </Link>
        </div>
        <div className="products-swiper-container">
          {!swiperReady ? (
            <Loader message="Loading Best Selling Products..." />
          ) : (
            <Swiper
              modules={[A11y, Autoplay, Navigation]}
              spaceBetween={30}
              slidesPerView={4}
              loop={false}
              autoplay={{ delay: 1000, disableOnInteraction: true }}
              
              breakpoints={{
                1440: { slidesPerView: 5, spaceBetween: 30 },
                1200: { slidesPerView: 4, spaceBetween: 25 },
                992: { slidesPerView: 3, spaceBetween: 20 },
                640: { slidesPerView: 2, spaceBetween: 15 },
                0: { slidesPerView: 1, spaceBetween: 10 },
              }}
            >
              {products.map((product: Product) => {
                const { discount, oldPrice } = getSimulatedPrice(
                  product.price,
                  product.id
                );
                const { ratingStars, reviewCount } = getSimulatedRating(
                  product.id
                );
                return (
                  <SwiperSlide key={product.id}>
                    <div className="home-product-card">
                      <div className="product-image-container">
                        <span className="discount-badge">-{discount}%</span>
                        <div className="action-icons">
                          <span className={`action-icon heart-icon ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`} onClick={() => {
                            const isInWishlist = wishlistItems.some(item => item.id === product.id);
                            toggleWishlist(product);
                            if (isInWishlist) {
                              toast.error('Removed from wishlist');
                            } else {
                              toast.success('Added to wishlist');
                            }
                          }}><img src={wishlist} alt="" /></span>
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
                            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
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
                              addToCart(product);
                              toast.success('Added to cart');
                            }
                          }}
                        >
                          {cartItems.some(item => item.id === product.id) ? 'Remove from Cart' : 'Add To Cart'}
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
          )}
        </div>

      </div>
      <div className="music-experience-section">
        <p className="categories-label">Categories</p>
        <h1 className="music-experience-title">Enhance Your Music Experience</h1>
        <div className="countdown-timer">
          <Countdown
            date={Date.now() + 5 * 24 * 60 * 60 * 1000 + 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 35 * 1000}
            renderer={({ days, hours, minutes, seconds }) => (
              <>
                <div className="time-unit">
                  <p>{String(days).padStart(2, '0')}</p>
                  <h4>Days</h4>
                </div>
                <div className="time-unit">
                  <p>{String(hours).padStart(2, '0')}</p>
                  <h4>Hours</h4>
                </div>
                <div className="time-unit">
                  <p>{String(minutes).padStart(2, '0')}</p>
                  <h4>Minutes</h4>
                </div>
                <div className="time-unit">
                  <p>{String(seconds).padStart(2, '0')}</p>
                  <h4>Seconds</h4>
                </div>
              </>
            )}
          />
        </div>
        <button className="buy-now-btn">Buy Now!</button>
        <div className="img">
          <img src={jbl} alt="JBL Speaker" />
        </div>
      </div>
      
      {/* ---------------------------------
          Explore Our Products Section
      --------------------------------- */}
      <div className="explore-products-section">
        <div className="timer-header-top">
          <div className="color-red"></div>
          <p>Our Products</p>
        </div>
        <div className="timer-content-row">
          <h1>Explore Our Products</h1>
          <div className="swiper-buttons">
            <button ref={explorePrevRef} className="custom-prev" aria-label="Previous Product">
              <img src={left} alt="Previous" />
            </button>
            <button ref={exploreNextRef} className="custom-next" aria-label="Next Product">
              <img src={right} alt="Next" />
            </button>
          </div>
        </div>
        
        <div className="explore-products-swiper-container">
          {!swiperReady ? (
            <Loader message="Loading Products..." />
          ) : (
            <Swiper
              onSwiper={(swiper) => { exploreSwiperRef.current = swiper; }}
              modules={[A11y, Navigation, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              autoplay={{ delay: 1000, disableOnInteraction: true }}
              navigation={{
                prevEl: explorePrevRef.current,
                nextEl: exploreNextRef.current,
              }}
            >
              {Array.from({ length: Math.ceil(products.length / 8) }, (_, slideIndex) => (
                <SwiperSlide key={slideIndex}>
                  <div className="explore-products-grid">
                    {products.slice(slideIndex * 8, (slideIndex + 1) * 8).map((product: Product) => {
                      const { ratingStars, reviewCount } = getSimulatedRating(product.id);
                      const badge = getProductBadge(product.id);

                      return (
                        <div key={product.id} className="explore-product-card">
                          <div className="product-image-container">
                            {badge && (
                              <span className={`product-badge ${badge.toLowerCase()}`}>
                                {badge}
                              </span>
                            )}
                            <div className="action-icons">
                              <span
                                className={`action-icon heart-icon ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`}
                                onClick={() => {
                                  const isInWishlist = wishlistItems.some(item => item.id === product.id);
                                  toggleWishlist(product);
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
                              loading="lazy"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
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
                                  addToCart(product);
                                  toast.success('Added to cart');
                                }
                              }}
                            >
                              {cartItems.some(item => item.id === product.id) ? 'Remove from Cart' : 'Add To Cart'}
                            </button>
                          </div>
                          <h3 className="product-title">{product.title}</h3>
                          <div className="price-box">
                            <p className="product-price">${product.price}</p>
                          </div>
                          <div className="rating">
                            <span className="stars">{ratingStars}</span>
                            <p className="review-count">{reviewCount}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
        
        <div className="view-all-button-container">
          <Link to="/all-products">
            <button className="view-all-products-btn">View All Products</button>
          </Link>
        </div>
      </div>

      {/* ---------------------------------
          New Arrival Section
      --------------------------------- */}
      <div className="new-arrival-section">
        <div className="timer-header-top">
          <div className="color-red"></div>
          <p>Featured</p>
        </div>
        <h1 className="section-title">New Arrival</h1>
        
        <div className="new-arrival-grid">
          <div className="arrival-item large-item">
            <img src={PlayStation} alt="PlayStation 5" />
            <div className="item-content">
              <h3>PlayStation 5</h3>
              <p>Black and White version of the PS5 coming out on sale.</p>
              <button className="shop-now-btn">Shop Now</button>
            </div>
          </div>
          
          <div className="arrival-column">
            <div className="arrival-item medium-item">
              <img src={women} alt="Women's Collections" />
              <div className="item-content">
                <h3>Women's Collections</h3>
                <p>Featured woman collections that give you another vibe.</p>
                <button className="shop-now-btn">Shop Now</button>
              </div>
            </div>
            
            <div className="arrival-row">
              <div className="arrival-item small-item">
                <img src={Speakers}alt="Speakers" />
                <div className="item-content">
                  <h3>Speakers</h3>
                  <p>Amazon wireless speakers</p>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="arrival-item small-item">
                <img src={Perfume} alt="Perfume" />
                <div className="item-content">
                  <h3>Perfume</h3>
                  <p>GUCCI INTENSE OUD EDP</p>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

       {/* Features Section */}
      <div className="features-section">
        <div className='b1'>
          <img src={onenew} className="page-one" alt="" />
          <h1>FREE AND FAST DELIVERY</h1>
          <p>Free delivery for all orders over $140</p>
        </div>
        <div className='b2'>
          <img src={twonew} className="page-two" alt="" />
          <h1>24/7 CUSTOMER SERVICE</h1>
          <p>Friendly 24/7 customer support</p>
        </div>
        <div className='b3'>
          <img src={threenew} className="page-three" alt="" />
          <h1>MONEY BACK GUARANTEE</h1>
          <p>We reurn money within 30 days</p>
        </div>
        </div>
      </div>

      <ScrollToTopButton />
    </div>
  );
};

export default HomePage;