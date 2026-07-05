import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import TrustBadges from './components/TrustBadges';
import ProductGridPremium from './components/ProductGridPremium';
import StorySection from './components/StorySection';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';
import { PRODUCTS } from './data/productCatalog';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Toast Notification handler
  const triggerToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    
    // Auto-remove toast after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Add Item to Pre-Order Cart
  const handlePreOrder = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        triggerToast(`${product.name_bn} এর প্রাক-অর্ডার শেয়ার ১টি বাড়ানো হয়েছে!`);
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      triggerToast(`${product.name_bn} সফলভাবে প্রাক-অর্ডার তালিকায় যোগ করা হয়েছে!`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove Cart Item
  const handleRemoveItem = (productId) => {
    const product = cart.find((item) => item.id === productId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    if (product) {
      triggerToast(`${product.name_bn} তালিকা থেকে বাদ দেওয়া হয়েছে।`);
    }
  };

  // Clear Cart
  const handleClearCart = () => {
    setCart([]);
  };

  // Scroll to search input helper
  const handleSearchFocus = () => {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      searchInput.focus();
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + (item.quantity || 1), 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onSearchClick={handleSearchFocus}
      />

      {/* Hero Section Carousel */}
      <HeroSlider onPreOrder={handlePreOrder} />

      {/* Philosophy & Trust Badges */}
      <TrustBadges />

      {/* Product Catalog Grid (Connected Filters, Search, Load More) */}
      <ProductGridPremium 
        products={PRODUCTS}
        onAddToCart={handlePreOrder}
      />

      {/* Story Section */}
      <StorySection />

      {/* Footer */}
      <Footer />

      {/* Cart Sidebar Panel */}
      <CartSidebar
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal Form */}
      <CheckoutModal
        cart={cart}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onClearCart={handleClearCart}
      />

      {/* Custom Toasts container */}
      <div className="shuddho-toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="shuddho-toast">
            <span>✨</span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
