import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { useNavigate, Link } from 'react-router-dom';
import './cart-page.css';

import Loader from '../components/loader';
import Swal from 'sweetalert2';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0); // خصم
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  // تحديث الكميات عند تغيير cartItems
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  useEffect(() => {
    const initialQuantities: Record<number, number> = {};
    cartItems.forEach(item => {
      initialQuantities[item.id] = item.quantity || 1;
    });
    setQuantities(initialQuantities);
  }, [cartItems]);

  if (loading) {
    return <Loader message="Loading Cart..." />;
  }

  const handleQuantityChange = (id: number, value: number) => {
    if (value < 1) return;
    setQuantities(prev => ({ ...prev, [id]: value }));
    updateQuantity(id, value);
  };

  const handleUpdateCart = () => {
    Object.entries(quantities).forEach(([id, quantity]) => {
      if (quantity > 0) {
        updateQuantity(Number(id), quantity);
      }
    });
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const quantity = quantities[item.id] !== undefined ? quantities[item.id] : (item.quantity || 1);
    return acc + item.price * quantity;
  }, 0);

  const shipping = 0; // Free shipping
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    if (!couponCode.trim()) {
      Swal.fire({
        title: 'Missing Coupon Code',
        text: 'Please enter a coupon code.',
        icon: 'warning',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (couponCode.toUpperCase() === 'DISCOUNT10') {
      const discountAmount = subtotal * 0.1;
      setDiscount(discountAmount);
      Swal.fire({
        title: 'Coupon Applied!',
        text: `You got 10% discount ($${discountAmount.toFixed(2)}) on your order.`,
        icon: 'success',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
    } else if (couponCode.toUpperCase() === 'SAVE50') {
      setDiscount(50);
      Swal.fire({
        title: 'Coupon Applied!',
        text: 'You saved $50 on your order.',
        icon: 'success',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
    } else {
      setDiscount(0);
      Swal.fire({
        title: 'Invalid Coupon',
        text: 'The coupon code you entered is not valid. Please try again.',
        icon: 'error',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Swal.fire({
        title: 'Empty Cart!',
        text: 'Your cart is empty. Please add some products before proceeding to checkout.',
        icon: 'info',
        showCloseButton: true,
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'Continue Shopping',
        allowOutsideClick: false
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/all-products');
          setTimeout(() => window.scrollTo(0, 0), 100);
        }
      });
      return;
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'To proceed to checkout and payment, you must log in first.',
        icon: 'warning',
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonColor: '#DB4444',
        denyButtonColor: '#007bff',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sign Up',
        denyButtonText: 'Log In',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.setItem('redirectAfterLogin', '/checkout');
          navigate('/sign-up');
          setTimeout(() => window.scrollTo(0, 0), 100);
        } else if (result.isDenied) {
          localStorage.setItem('redirectAfterLogin', '/checkout');
          navigate('/login');
          setTimeout(() => window.scrollTo(0, 0), 100);
        }
      });
    } else {
      navigate('/checkout');
      setTimeout(() => window.scrollTo(0, 0), 100);
    }
  };

  return (
    <div className="cart-page-container">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/home">Home</Link> / <span>Cart</span>
      </nav>

      {/* Cart Table */}
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id}>
              <td className="product-info">
                <div className="product-image-wrapper">
                  <img
                     src={item.images?.[0]}
                    alt={item.title}
                    className="product-image"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+";
                    }}
                  />
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove product"
                  >
                    ×
                  </button>
                </div>
                <span>{item.title}</span>
              </td>
              <td>${item.price}</td>
              <td>
                <label
                  htmlFor={`quantity-${item.id}`}
                  className="sr-only"
                >
                  Quantity for {item.title}
                </label>
                <input
                  id={`quantity-${item.id}`}
                  type="number"
                  min={1}
                  value={quantities[item.id] || item.quantity || 1}
                  onChange={e =>
                    handleQuantityChange(item.id, Number(e.target.value))
                  }
                  className="quantity-input"
                  title={`Quantity for ${item.title}`}
                />
              </td>
              <td>
                ${(
                  item.price * (quantities[item.id] || item.quantity || 1)
                ).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Actions */}
      <div className="cart-actions">
        <button
          className="return-btn"
          onClick={() => navigate('/all-products')}
        >
          Return To Shop
        </button>
        <button
          className="update-btn"
          onClick={handleUpdateCart}
        >
          Update Cart
        </button>
      </div>

      {/* Coupon + Total */}
      <div className="coupon-and-total">
        
        {/* Coupon */}
        <div className="coupon-container">
          <input
            type="text"
            placeholder="Coupon Code"
            value={couponCode}
            onChange={e => setCouponCode(e.target.value)}
            className="coupon-input1"
          />
          <button
            className="apply-coupon-btn1"
            onClick={applyCoupon}
          >
            Apply Coupon
          </button>
        </div>

        {/* Cart Total */}
        <div className="cart-total">
          <h3>Cart Total</h3>
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="total-row">
              <span>Discount:</span>
              <span>- ${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="total-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="total-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className="checkout-btn"
            onClick={handleCheckout}
          >
            Proceed to checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
