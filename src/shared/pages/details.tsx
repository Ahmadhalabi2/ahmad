import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './details.css';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import wishlist from '../../../src/assets/images/Vector (9).svg';
import car from '../../../src/assets/images/icon-delivery.svg';
import Return from '../../../src/assets/images/Icon-return.svg';
import view from '../../../src/assets/images/Group (1).svg';
import Loader from '../components/loader';
import { useProduct, useCategoryProducts } from '../../lib/api';
import type { Product } from '../../lib/api';

const Details: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const productIdNum = productId ? parseInt(productId) : undefined;
  const { data: product, isLoading: productLoading } = useProduct(productIdNum!);
  const { data: relatedProductsData, isLoading: relatedLoading } = useCategoryProducts(product?.category?.id || 0);
  const { addToCart, toggleWishlist, wishlistItems, cartItems, removeFromCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#000');
  const [mainImage, setMainImage] = useState<string>('');

  useEffect(() => {
    if (product?.images?.[0]) {
      setMainImage(product.images[0]);
    }
  }, [product]);

  if (productLoading || relatedLoading) return <Loader message="Loading Product Details..." />;
  if (!product) return <div className="details-container">Product not found.</div>;

  const relatedProducts = (relatedProductsData || [])
    .filter((p: Product) => p.id !== product.id && p.images?.[0]?.startsWith('https') && !p.images?.[0]?.includes('placeimg.com'))
    .slice(0, 8);

  const isInCart = cartItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      removeFromCart(product.id);
      toast.info('Removed from cart');
    } else {
      addToCart({ id: product.id, title: product.title, price: product.price, images: product.images });
      toast.success('Added to cart');
    }
  };

  const getSimulatedPrice = (price: number, id: number) => {
    const discounts = [40, 35, 30, 25];
    const discount = discounts[id % discounts.length];
    const oldPrice = Math.round(price / (1 - discount / 100));
    return { discount, oldPrice };
  };

  const getSimulatedRating = (id: number) => {
    const ratings = [4.5, 4.2, 4.0, 4.8, 3.9];
    const reviewCounts = [88, 75, 99, 105, 60];
    const ratingValue = ratings[id % ratings.length];
    let stars = "";
    for (let i = 0; i < 5; i++) {
      stars += i < Math.floor(ratingValue) ? "★" : "☆";
    }
    return {
      ratingStars: stars,
      reviewCount: `(${reviewCounts[id % reviewCounts.length]})`,
    };
  };



  return (
    <div className="details-container">
      <nav className="breadcrumb">
        <Link to="/home">Home</Link> /{" "}
        <Link to={`/category/${product.category?.id || ''}`}>
          {product.category?.name || 'Category'}
        </Link> / <span>{product.title}</span>
      </nav>

      <div className="details-main">
        <div className="thumbnail-gallery">
          {product.images.slice(0, 4).map((img: string, i: number) => (
            <img
              key={i}
              src={img}
              alt={`${product.title} thumbnail ${i + 1}`}
              className={`thumbnail-image ${mainImage === img ? 'active' : ''}`}
              onClick={() => setMainImage(img)}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+";
              }}
            />
          ))}
        </div>

        <div className="main-image-container">
          <img
            src={mainImage}
            alt={product.title}
            className="main-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";
            }}
          />
        </div>

        <div className="product-info">
          <h1>{product.title}</h1>
          <div className="rating-reviews-stock">
            <div className="rating">
              <span className="stars">★★★★☆</span>
              <p className="review-count">(150 Reviews)</p>
            </div>
            <div className="stock-status">In Stock</div>
          </div>

          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>

          <hr />

          <div className="options">
            <div className="colors">
              <label>Colours:</label>
              <div className="color-group">
                <button
                  className={`color-btn ${selectedColor === '#000' ? 'selected' : ''}`}
                  onClick={() => setSelectedColor('#000')}
                ></button>
                <button
                  className={`color-btn ${selectedColor === '#f28b82' ? 'selected' : ''}`}
                  onClick={() => setSelectedColor('#f28b82')}
                ></button>
              </div>
            </div>

            <div className="sizes">
              <label>Size:</label>
              <div className="size-list">
                {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="quantity-buy-flex">
            <button
              className="quantity-btn"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              readOnly
              className="quantity-input"
            />
            <button
              className="quantity-btn"
              onClick={() => setQuantity(q => q + 1)}
            >
              +
            </button>
            <button
              className="buy-now-btn"
              onClick={handleAddToCart}
            >
              {isInCart ? 'Remove from Cart' : 'Buy Now'}
            </button>
            <button 
              className={`wishlist-btn ${wishlistItems.some(item => item.id === product.id) ? 'active' : ''}`}
              onClick={() => {
                const isInWishlist = wishlistItems.some(item => item.id === product.id);
                toggleWishlist({ id: product.id, title: product.title, price: product.price, images: product.images });
                toast[isInWishlist ? 'error' : 'success'](isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
              }}
            >
              <img src={wishlist} alt="Wishlist" />
            </button>
          </div>

          <div className="delivery-info">
            <div className="delivery-card">
              <img src={car} alt="Delivery" />
              <div>
                <strong>Free Delivery</strong>
                <p>Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="delivery-card">
              <img src={Return} alt="Return" />
              <div>
                <strong>Return Delivery</strong>
                <p>Free 30 Days Delivery Returns. <Link to="/return-policy">Details</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h2>Related Items</h2>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={4}
            spaceBetween={20}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 10 },
              640: { slidesPerView: 2, spaceBetween: 15 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
          >
            {relatedProducts.map((relatedProduct: Product) => {
              const { discount, oldPrice } = getSimulatedPrice(relatedProduct.price, relatedProduct.id);
              const { ratingStars, reviewCount } = getSimulatedRating(relatedProduct.id);
              const isRelatedInCart = cartItems.some(item => item.id === relatedProduct.id);

              return (
                <SwiperSlide key={relatedProduct.id}>
                  <div className="related-product-card">
                    <div className="related-product-image-container">
                      {discount && <div className="discount-badge">-{discount}%</div>}
                      <img
                        src={relatedProduct.images?.[0]}
                        alt={relatedProduct.title}
                        className="related-product-image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";
                        }}
                      />
                      <div className="product-overlay">
                        <button 
                          className={`wishlist-btn ${wishlistItems.some(item => item.id === relatedProduct.id) ? 'active' : ''}`}
                          onClick={() => {
                            const isInWishlist = wishlistItems.some(item => item.id === relatedProduct.id);
                            toggleWishlist({ id: relatedProduct.id, title: relatedProduct.title, price: relatedProduct.price, images: relatedProduct.images });
                            toast[isInWishlist ? 'error' : 'success'](isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
                          }}
                        >
                          <img src={wishlist} alt="Wishlist" />
                        </button>
                        <Link to={`/details/${relatedProduct.id}`} className="view-btn">
                          <img src={view} alt="View" />
                        </Link>
                      </div>
                      <button
                        className={`add-to-cart-btn ${isRelatedInCart ? 'in-cart' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isRelatedInCart) {
                            removeFromCart(relatedProduct.id);
                            toast.info('Removed from cart');
                          } else {
                            addToCart({ id: relatedProduct.id, title: relatedProduct.title, price: relatedProduct.price, images: relatedProduct.images });
                            toast.success('Added to cart');
                          }
                        }}
                      >
                        {isRelatedInCart ? 'Remove from Cart' : 'Add To Cart'}
                      </button>
                    </div>
                    <div className="related-product-info">
                      <h3 className="related-product-title">{relatedProduct.title}</h3>
                      <div className="price-container">
                        <span className="current-price">${relatedProduct.price}</span>
                        {discount && <span className="old-price">${oldPrice}</span>}
                      </div>
                      <div className="rating-container">
                        <span className="stars">{ratingStars}</span>
                        <span className="review-count">{reviewCount}</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      )}
    </div>
  );
};

export default Details;