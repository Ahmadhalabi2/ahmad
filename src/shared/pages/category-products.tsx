import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import './category-products.css';
import wishlist from'../../../src/assets/images/Vector (9).svg';
import view from '../../../src/assets/images/Group (1).svg';

import Loader from '../components/loader';
import { useCategory, useCategoryProducts } from '../../lib/api';
import type { Product } from '../../lib/api';

const CategoryProducts: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const categoryIdNum = categoryId ? parseInt(categoryId) : undefined;
  const { data: categoryData, isLoading: categoryLoading } = useCategory(categoryIdNum!);
  const { data: productsData, isLoading: productsLoading } = useCategoryProducts(categoryIdNum!);
  const { addToCart, toggleWishlist, wishlistItems, cartItems, removeFromCart } = useCart();

  if (categoryLoading || productsLoading) {
    return <Loader message="Loading Category Products..." />;
  }

  const categoryName = categoryData?.name || '';
  const products = (productsData || []).filter((p: Product) => p.images && p.images.length > 0 && p.images[0]?.startsWith('https') && !p.images[0]?.includes('placeimg.com'));

  return (
    <div className="category-products-page">
      <nav className="breadcrumb">
              <Link to="/home">Home</Link> / <span>Product</span>
            </nav>
      <h1>{categoryName} Products ({products.length})</h1>

      {products.length === 0 ? (
        <div className="no-products">
          <p>No products found in this category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product: Product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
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
                  src={product.images[0]}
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
                  {cartItems.some(item => item.id === product.id) ? 'Remove from Cart' : 'Add To Cart'}
                </button>
              </div>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;