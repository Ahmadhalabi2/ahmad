import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import './checkout-page.css';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import visa from "../../assets/images/image 32.svg";
import master from "../../assets/images/image 30.svg";
import amex from "../../assets/images/image 31.svg";
import paypal from "../../assets/images/image 33.svg";

const CheckoutPage: React.FC = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    companyName: '',
    streetAddress: '',
    apartment: '',
    city: '',
    phoneNumber: '',
    email: '',
    saveInfo: false,
    paymentMethod: 'cash',
    couponCode: '',
  });

  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce(
    (acc, item) => {
      return acc + item.price * item.quantity;
    },
    0
  );
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping
  const total = subtotal - discount + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = formData.couponCode.trim().toUpperCase();

    if (!code) {
      Swal.fire({
        title: 'Missing Coupon Code',
        text: 'Please enter a coupon code.',
        icon: 'warning',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (code === 'DISCOUNT10') {
      setDiscount(subtotal * 0.1);
      Swal.fire({
        title: 'Coupon Applied!',
        text: 'You got 10% discount on your order.',
        icon: 'success',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
    } else if (code === 'SAVE50') {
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

  const validateForm = () => {
    const errors = [];

    // Name validation (only letters and spaces)
    if (!formData.firstName.trim()) {
      errors.push('First Name is required');
    } else if (!/^[a-zA-Z\s]+$/.test(formData.firstName)) {
      errors.push('First Name should contain only letters');
    }

    // Company name validation
    if (!formData.companyName.trim()) {
      errors.push('Company Name is required');
    }

    // Street address validation
    if (!formData.streetAddress.trim()) {
      errors.push('Street Address is required');
    } else if (formData.streetAddress.length < 5) {
      errors.push('Street Address is too short');
    }

    // Apartment validation
    if (!formData.apartment.trim()) {
      errors.push('Apartment is required');
    }

    // City validation (only letters and spaces)
    if (!formData.city.trim()) {
      errors.push('City is required');
    } else if (!/^[a-zA-Z\s]+$/.test(formData.city)) {
      errors.push('City should contain only letters');
    }

    // Phone validation (numbers, spaces, +, -, ())
    if (!formData.phoneNumber.trim()) {
      errors.push('Phone Number is required');
    } else if (!/^[\d\s+\-()]+$/.test(formData.phoneNumber) || formData.phoneNumber.replace(/\D/g, '').length < 8) {
      errors.push('Phone Number format is invalid');
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.push('Email Address is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push('Email Address format is invalid');
    }

    return errors;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const errors = validateForm();
    
    if (errors.length > 0) {
      Swal.fire({
        title: 'Invalid Information',
        text: `Please correct the following: ${errors.join(', ')}`,
        icon: 'error',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'OK'
      });
      return;
    }

    // Save order to localStorage
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const order = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        items: cartItems,
        total: total,
        paymentMethod: formData.paymentMethod === 'bank' ? 'electronic' : 'cash',
        status: 'Pending',
        billingInfo: {
          firstName: formData.firstName,
          companyName: formData.companyName,
          streetAddress: formData.streetAddress,
          apartment: formData.apartment,
          city: formData.city,
          phoneNumber: formData.phoneNumber,
          email: formData.email
        }
      };

      const existingOrders = localStorage.getItem(`orders_${currentUser}`);
      const orders = existingOrders ? JSON.parse(existingOrders) : [];
      orders.push(order);
      localStorage.setItem(`orders_${currentUser}`, JSON.stringify(orders));
    }

    Swal.fire({
      title: 'Order Placed Successfully!',
      text: 'Thank you for your purchase. Your order has been confirmed.',
      icon: 'success',
      confirmButtonColor: '#DB4444',
      confirmButtonText: 'OK'
    }).then(() => {
      // Clear cart but keep wishlist
      clearCart();
      navigate('/home');
      setTimeout(() => window.scrollTo(0, 0), 100);
    });
  };

  return (
    <div className="checkout-page-container">
       {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/cart">Cart</Link> / <span>Checkout</span>
      </nav>
      <h2>Billing Details</h2>
      <div className="checkout-content">
        {/* Billing Form */}
        <form className="billing-form">
          <label>
            First Name*<br />
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="e.g. John"
              required
              className="checkout-input"
            />
          </label>

          <label>
            Company Name<br />
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              placeholder="e.g. ABC Company Ltd."
              required
              className="checkout-input"
            />
          </label>

          <label>
            Street Address*<br />
            <input
              type="text"
              name="streetAddress"
              value={formData.streetAddress}
              onChange={handleInputChange}
              placeholder="e.g. 123 Main Street"
              required
              className="checkout-input"
            />
          </label>

          <label>
            Apartment, floor, etc. (optional)<br />
            <input
              type="text"
              name="apartment"
              value={formData.apartment}
              onChange={handleInputChange}
              placeholder="e.g. Apt 4B, Floor 2"
              required
              className="checkout-input"
            />
          </label>

          <label>
            Town/City*<br />
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="e.g. New York"
              required
              className="checkout-input"
            />
          </label>

          <label>
            Phone Number*<br />
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="e.g. +1 (555) 123-4567"
              required
              className="checkout-input"
            />
          </label>

          <label>
            Email Address*<br />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. john@example.com"
              required
              className="checkout-input"
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="saveInfo"
              checked={formData.saveInfo}
              onChange={handleInputChange}
            />
            Save this information for faster check-out next time
          </label>
        </form>

        {/* Order Summary */}
        <div className="order-summary">
          {cartItems.map((item) => (
            <div key={item.id} className="order-item">
              <img src={item.images?.[0]} alt={item.title} />
              <div className="item-details">
                <span className="item-title">{item.title}</span>
                <span className="item-quantity">Qty: {item.quantity}</span>
              </div>
              <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr />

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
            <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
          </div>

          <div className="total-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {/* Payment Methods */}
          <div className="payment-methods">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="bank"
                checked={formData.paymentMethod === 'bank'}
                onChange={handleInputChange}
              />
              Bank
            </label>
            <div className="payment-icons">
              <img src={visa} alt="Visa" />
              <img src={master} alt="Mastercard" />
              <img src={amex} alt="Amex" />
              <img src={paypal} alt="Paypal" />
            </div>

            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={formData.paymentMethod === 'cash'}
                onChange={handleInputChange}
              />
              Cash on delivery
            </label>
          </div>

          {/* Coupon */}
          <form className="coupon-section" onSubmit={handleApplyCoupon}>
            <input
              type="text"
              placeholder="Coupon Code"
              name="couponCode"
              value={formData.couponCode}
              onChange={handleInputChange}
              className="coupon-input"
              aria-label="Coupon Code"
            />
            <button type="submit" className="apply-coupon-btn">
              Apply Coupon
            </button>
          </form>

          {/* Place Order */}
          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
