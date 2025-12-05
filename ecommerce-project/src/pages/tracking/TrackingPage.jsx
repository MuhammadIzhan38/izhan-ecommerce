import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './TrackingPage.css';

export function TrackingPage ({ cart }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the product data passed from the OrdersPage
  const { product, quantity, deliveryDate, orderId } = location.state || {};
  
  const [loading, setLoading] = useState(!location.state);
  const [orderData, setOrderData] = useState(null);

  // If no product data was passed, try to fetch from API
  useEffect(() => {
    if (location.state) {
      // We have data from the state, use it
      setOrderData({
        product,
        quantity,
        deliveryDate,
        orderId,
        status: "shipped" // You would fetch this from your API
      });
      setLoading(false);
    } else {
      // No data passed, maybe user came directly to /tracking
      // You could fetch from API or redirect
      // For now, we'll show a message
      setLoading(false);
    }
  }, [location.state, product, quantity, deliveryDate, orderId]);

  const handleBackToOrders = () => {
    navigate('/orders');
  };

  if (loading) {
    return (
      <div className="tracking-page">
        <div className="loading">Loading order details...</div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="tracking-page">
        <div className="no-order-selected">
          <h2>No order selected</h2>
          <p>Please go to your orders and click "Track package" on an item.</p>
          <button 
            className="back-to-orders-link link-primary" 
            onClick={handleBackToOrders}
          >
            View all orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="header">
        <div className="left-section">
          <a href="/" className="header-link">
            <img className="logo" src="images/logo-white.png" alt="Logo" />
            <img className="mobile-logo" src="images/mobile-logo-white.png" alt="Mobile Logo" />
          </a>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" />
          <button className="search-button">
            <img className="search-icon" src="images/icons/search-icon.png" alt="Search" />
          </button>
        </div>

        <div className="right-section">
          <a className="orders-link header-link" href="/orders">
            <span className="orders-text">Orders</span>
          </a>

          <a className="cart-link header-link" href="/checkout">
            <img className="cart-icon" src="images/icons/cart-icon.png" alt="Cart" />
            {cart && cart.length > 0 && (
              <div className="cart-quantity">{cart.length}</div>
            )}
            <div className="cart-text">Cart</div>
          </a>
        </div>
      </div>

      <div className="tracking-page">
        <div className="order-tracking">
          <button 
            className="back-to-orders-link link-primary" 
            onClick={handleBackToOrders}
          >
            View all orders
          </button>

          <div className="order-id-info">
            Order ID: {orderData.orderId}
          </div>

          <div className="delivery-date">
            Arriving on {orderData.deliveryDate}
          </div>

          <div className="product-info">
            {orderData.product.name}
          </div>

          <div className="product-info">
            Quantity: {orderData.quantity}
          </div>

          <img 
            className="product-image" 
            src={orderData.product.image} 
            alt={orderData.product.name}
          />

          <div className="progress-labels-container">
            <div className="progress-label">
              Preparing
            </div>
            <div className={`progress-label ${orderData.status === 'shipped' || orderData.status === 'delivered' ? 'current-status' : ''}`}>
              Shipped
            </div>
            <div className={`progress-label ${orderData.status === 'delivered' ? 'current-status' : ''}`}>
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar"></div>
          </div>
        </div>
      </div>
    </>
  );
}