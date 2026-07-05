import React from 'react';
import { X, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';

const CartSidebar = ({ cart = [], isOpen, onClose, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  return (
    <>
      {/* Backdrop */}
      <div className="cart-sidebar-backdrop" onClick={onClose}></div>

      {/* Sidebar Panel */}
      <div className="cart-sidebar">
        {/* Header */}
        <div className="cart-sidebar-header">
          <div className="cart-header-title">
            <ShoppingBag size={20} className="cart-header-icon" />
            <h3>সিকিউরড প্রাক-অর্ডার সংগ্রহ</h3>
          </div>
          <button className="close-sidebar-btn" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="cart-sidebar-content">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <ShoppingBag size={48} className="empty-cart-icon" />
              <h4>কোনো প্রাক-অর্ডার শেয়ার পাওয়া যায়নি!</h4>
              <p>ক্যাটালগ থেকে সতেজ ব্যাচের শেয়ার বুকিং করতে "Secure My Share" এ চাপুন।</p>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item, index) => {
                const quantity = item.quantity || 1;
                return (
                  <div className="cart-item-card" key={`${item.id}-${index}`}>
                    <div className="cart-item-info">
                      <div className="cart-item-name-group">
                        <span className="cart-item-name-bn">{item.name_bn}</span>
                        <span className="cart-item-name-en">{item.name_en}</span>
                      </div>
                      <div className="cart-item-meta">
                        <span>৳ {item.price}</span>
                        <span>•</span>
                        <span>{item.weight_grams}g</span>
                      </div>
                    </div>

                    <div className="cart-item-controls">
                      {/* Quantity Toggles */}
                      <div className="quantity-selector">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                          disabled={quantity <= 1}
                        >
                          -
                        </button>
                        <span>{quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, quantity + 1)}>+</button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        className="remove-item-btn" 
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Summary & Action */}
        {cart.length > 0 && (
          <div className="cart-sidebar-footer">
            <div className="cart-summary-row">
              <span>উপমোট (Subtotal)</span>
              <span className="cart-subtotal-price">৳ {subtotal}</span>
            </div>

            <div className="trust-checkout-badge">
              <ShieldCheck size={16} />
              <span>Zero-Stock: Fresh batch is processed post-order.</span>
            </div>

            <button className="btn-proceed-checkout" onClick={onCheckout}>
              প্রাক-অর্ডার সম্পন্ন করুন • Checkout
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
          border-bottom: 1px solid rgba(30, 63, 32, 0.08);
          background-color: #1E3F20;
          color: white;
        }

        .cart-header-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cart-header-title h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          margin: 0;
          font-family: var(--font-body);
        }

        .cart-header-icon {
          color: #C07A45;
        }

        .close-sidebar-btn {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease;
        }

        .close-sidebar-btn:hover {
          transform: rotate(90deg);
        }

        .cart-sidebar-content {
          flex-grow: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .empty-cart-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          height: 100%;
          color: #6B7280;
          padding: 0 16px;
        }

        .empty-cart-icon {
          color: rgba(30, 63, 32, 0.15);
          margin-bottom: 20px;
        }

        .empty-cart-state h4 {
          font-size: 1.15rem;
          color: #1E3F20;
          margin-bottom: 8px;
          font-family: var(--font-body);
        }

        .empty-cart-state p {
          font-size: 0.85rem;
          line-height: 1.5;
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cart-item-card {
          background-color: white;
          border: 1px solid rgba(30, 63, 32, 0.06);
          padding: 16px;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          box-shadow: var(--shadow-micro);
        }

        .cart-item-info {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex-grow: 1;
        }

        .cart-item-name-group {
          display: flex;
          flex-direction: column;
        }

        .cart-item-name-bn {
          font-size: 0.95rem;
          font-weight: 600;
          color: #1E3F20;
          font-family: var(--font-body);
        }

        .cart-item-name-en {
          font-size: 0.75rem;
          color: #6B7280;
        }

        .cart-item-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #C07A45;
          font-weight: 600;
        }

        .cart-item-controls {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }

        .quantity-selector {
          display: flex;
          align-items: center;
          background-color: #FDFAF3;
          border: 1px solid rgba(30, 63, 32, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .quantity-selector button {
          border: none;
          background: none;
          width: 24px;
          height: 24px;
          font-weight: bold;
          font-size: 0.9rem;
          color: #1E3F20;
          cursor: pointer;
        }

        .quantity-selector button:disabled {
          color: #D1D5DB;
          cursor: not-allowed;
        }

        .quantity-selector span {
          width: 28px;
          text-align: center;
          font-size: 0.8rem;
          font-weight: 600;
          color: #1E3F20;
        }

        .remove-item-btn {
          background: none;
          border: none;
          color: #D32F2F;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s ease;
        }

        .remove-item-btn:hover {
          opacity: 1;
        }

        .cart-sidebar-footer {
          padding: 24px;
          border-top: 1px solid rgba(30, 63, 32, 0.08);
          background-color: white;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cart-summary-row {
          display: flex;
          justify-content: space-between;
          font-weight: 600;
          font-size: 0.95rem;
          color: #2C2C2C;
          font-family: var(--font-body);
        }

        .cart-subtotal-price {
          color: #1E3F20;
          font-size: 1.25rem;
          font-weight: 700;
        }

        .trust-checkout-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: #6B7280;
          background-color: #FDFAF3;
          padding: 8px 12px;
          border-radius: 4px;
          border: 1px solid rgba(30, 63, 32, 0.05);
        }

        .btn-proceed-checkout {
          background-color: #C07A45;
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 14px;
          cursor: pointer;
          transition: all 0.25s ease;
          text-align: center;
          font-family: var(--font-body);
        }

        .btn-proceed-checkout:hover {
          background-color: #1E3F20;
          transform: translateY(-1px);
        }
      `}</style>
    </>
  );
};

export default CartSidebar;
