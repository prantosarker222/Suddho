import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck } from 'lucide-react';

const CheckoutModal = ({ cart = [], isOpen, onClose, onClearCart }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    district: 'Dhaka',
    paymentMethod: 'cod'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert('অনুগ্রহ করে সব তথ্য দিন। Please fill in all fields.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const orderId = `SH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setGeneratedOrderId(orderId);
      setIsSubmitting(false);
      setOrderSuccess(true);
      onClearCart(); // empty cart state
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal-container">
        {/* Close Button */}
        {!orderSuccess && (
          <button className="checkout-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        )}

        {/* Form Body */}
        {!orderSuccess ? (
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="checkout-header">
              <h2>শিপিং এবং পেমেন্ট বিবরণী</h2>
              <p>প্রাক-অর্ডার শেয়ার সুরক্ষিত করতে তথ্য দিন।</p>
            </div>

            <div className="checkout-body">
              {/* Form Input fields */}
              <div className="checkout-fields">
                <div className="form-group">
                  <label htmlFor="name">আপনার নাম * (Your Name)</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="উদাঃ আবদুর রহমান"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">মোবাইল নম্বর * (Phone Number)</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="উদাঃ 017xxxxxxxx"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">পূর্ণ ঠিকানা * (Delivery Address)</label>
                  <textarea
                    id="address"
                    name="address"
                    required
                    rows="2"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="গ্রাম, রাস্তা, ডাকঘর ও থানা"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label htmlFor="district">জেলা (District)</label>
                    <select
                      id="district"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                    >
                      <option value="Dhaka">ঢাকা (Dhaka)</option>
                      <option value="Chittagong">চট্টগ্রাম (Chittagong)</option>
                      <option value="Sylhet">সিলেট (Sylhet)</option>
                      <option value="Rajshahi">রাজশাহী (Rajshahi)</option>
                      <option value="Khulna">খুলনা (Khulna)</option>
                      <option value="Barisal">বরিশাল (Barisal)</option>
                      <option value="Rangpur">রংপুর (Rangpur)</option>
                      <option value="Mymensingh">ময়মনসিংহ (Mymensingh)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Order Summary & Payment Options */}
              <div className="checkout-payment-summary">
                <div className="order-summary-box">
                  <h4>প্রাক-অর্ডার সারসংক্ষেপ</h4>
                  <div className="summary-list">
                    {cart.map((item, i) => (
                      <div className="summary-item" key={i}>
                        <span>{item.name_bn} x{item.quantity || 1}</span>
                        <span>৳ {item.price * (item.quantity || 1)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="summary-total-row">
                    <span>সর্বমোট (Total)</span>
                    <span>৳ {total}</span>
                  </div>
                </div>

                <div className="payment-options-box">
                  <h4>পেমেন্ট পদ্ধতি</h4>
                  
                  <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                    />
                    <div className="payment-details">
                      <span className="payment-title">ক্যাশ অন ডেলিভারি</span>
                      <span className="payment-sub">পণ্য বুঝে পেয়ে মূল্য পরিশোধ করুন।</span>
                    </div>
                  </label>

                  <label className={`payment-option ${formData.paymentMethod === 'bkash' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bkash"
                      checked={formData.paymentMethod === 'bkash'}
                      onChange={handleChange}
                    />
                    <div className="payment-details">
                      <span className="payment-title">বিকাশ (bKash)</span>
                      <span className="payment-sub">৫% অগ্রিম পেমেন্টে ফ্রি হোম ডেলিভারি!</span>
                    </div>
                  </label>

                  <label className={`payment-option ${formData.paymentMethod === 'nagad' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="nagad"
                      checked={formData.paymentMethod === 'nagad'}
                      onChange={handleChange}
                    />
                    <div className="payment-details">
                      <span className="payment-title">নগদ (Nagad)</span>
                      <span className="payment-sub">দ্রুত পেমেন্ট প্রসেসিং।</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="checkout-footer">
              <button type="submit" className="btn-submit-order" disabled={isSubmitting}>
                {isSubmitting ? (
                  <div className="submitting-spinner">
                    <div className="spinner"></div>
                    <span>অর্ডার প্রসেস হচ্ছে...</span>
                  </div>
                ) : (
                  <span>প্রাক-অর্ডার সম্পন্ন করুন (৳ {total})</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="order-success-screen animate-fade-in">
            <CheckCircle size={64} className="success-icon" />
            <h2>প্রাক-অর্ডার সফলভাবে গৃহীত হয়েছে!</h2>
            <p className="success-msg">
              আপনার শেয়ারটি সফলভাবে সুরক্ষিত করা হয়েছে। ফসল কাটার পর প্রসেসিং সম্পন্ন করে এটি শিপমেন্ট করা হবে।
            </p>

            <div className="success-details-card">
              <div className="success-detail-row">
                <span>অর্ডার আইডি (Order ID):</span>
                <strong>{generatedOrderId}</strong>
              </div>
              <div className="success-detail-row">
                <span>পেমেন্ট স্ট্যাটাস:</span>
                <span className="status-badge-pending">
                  {formData.paymentMethod === 'cod' ? 'Cash on Delivery (Pending)' : 'Advance Verified (Secured)'}
                </span>
              </div>
              <div className="success-detail-row">
                <span>ডেলিভারি ব্যাচ শিপিং:</span>
                <strong>৭২ ঘণ্টার মধ্যে প্রসেসিং শুরু</strong>
              </div>
            </div>

            <div className="success-badge">
              <ShieldCheck size={16} />
              <span>একটি সতেজ এবং খাঁটি ব্যাচ আপনার ঠিকানায় আসছে! ধন্যবাদ।</span>
            </div>

            <button className="btn-close-success" onClick={onClose}>
              হোমপেজে ফিরে যান
            </button>
          </div>
        )}
      </div>

      <style>{`
        .checkout-modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(30, 63, 32, 0.4);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.25s ease-out;
        }

        .checkout-modal-container {
          background-color: #FDFAF3;
          width: 100%;
          max-width: 900px;
          border-radius: 12px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
          overflow: hidden;
          position: relative;
          border: 1.5px solid rgba(30, 63, 32, 0.08);
          animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .checkout-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          background: white;
          border: 1px solid rgba(30, 63, 32, 0.1);
          color: #1E3F20;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          box-shadow: var(--shadow-micro);
          transition: all 0.2s ease;
        }

        .checkout-close-btn:hover {
          background-color: #D32F2F;
          color: white;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          max-height: 90vh;
        }

        .checkout-header {
          padding: 24px 32px 16px;
          border-bottom: 1px solid rgba(30, 63, 32, 0.06);
          background-color: #1E3F20;
          color: white;
        }

        .checkout-header h2 {
          font-size: 1.4rem;
          font-weight: 600;
          color: white;
          margin-bottom: 4px;
          font-family: var(--font-body);
        }

        .checkout-header p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.85rem;
          margin: 0;
          font-family: var(--font-body);
        }

        .checkout-body {
          padding: 24px 32px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          overflow-y: auto;
        }

        @media (min-width: 768px) {
          .checkout-body {
            grid-template-columns: 1fr 1fr;
          }
        }

        .checkout-fields {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #1E3F20;
          font-family: var(--font-body);
        }

        .form-group input, 
        .form-group textarea, 
        .form-group select {
          border: 1px solid rgba(30, 63, 32, 0.15);
          background-color: white;
          border-radius: 6px;
          padding: 10px 14px;
          font-size: 0.9rem;
          outline: none;
          transition: all 0.25s ease;
          font-family: var(--font-body);
        }

        .form-group input:focus, 
        .form-group textarea:focus, 
        .form-group select:focus {
          border-color: #1E3F20;
          box-shadow: 0 0 0 3px rgba(30, 63, 32, 0.08);
        }

        .checkout-payment-summary {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .order-summary-box {
          background-color: white;
          border: 1px solid rgba(30, 63, 32, 0.08);
          border-radius: 8px;
          padding: 16px;
        }

        .order-summary-box h4,
        .payment-options-box h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: #1E3F20;
          margin-bottom: 12px;
          border-bottom: 1.5px solid rgba(30, 63, 32, 0.05);
          padding-bottom: 6px;
          font-family: var(--font-body);
        }

        .summary-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-height: 120px;
          overflow-y: auto;
          margin-bottom: 12px;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #6B7280;
          font-family: var(--font-body);
        }

        .summary-total-row {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          font-size: 1rem;
          color: #1E3F20;
          border-top: 1px solid rgba(30, 63, 32, 0.1);
          padding-top: 8px;
        }

        .payment-options-box {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .payment-option {
          border: 1px solid rgba(30, 63, 32, 0.1);
          background-color: white;
          padding: 10px 16px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .payment-option:hover {
          border-color: #C07A45;
          background-color: #FDFAF3;
        }

        .payment-option.selected {
          border-color: #1E3F20;
          background-color: rgba(30, 63, 32, 0.03);
          box-shadow: var(--shadow-micro);
        }

        .payment-details {
          display: flex;
          flex-direction: column;
        }

        .payment-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: #1E3F20;
          font-family: var(--font-body);
        }

        .payment-sub {
          font-size: 0.75rem;
          color: #6B7280;
          font-family: var(--font-body);
        }

        .checkout-footer {
          padding: 16px 32px 24px;
          border-top: 1px solid rgba(30, 63, 32, 0.06);
          background-color: white;
          display: flex;
          justify-content: flex-end;
        }

        .btn-submit-order {
          background-color: #C07A45;
          color: white;
          font-size: 1rem;
          font-weight: 700;
          padding: 12px 32px;
          border-radius: 6px;
          cursor: pointer;
          border: none;
          transition: all 0.25s ease;
          width: 100%;
          font-family: var(--font-body);
        }

        @media (min-width: 768px) {
          .btn-submit-order {
            width: auto;
          }
        }

        .btn-submit-order:hover {
          background-color: #1E3F20;
        }

        .submitting-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .spinner {
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          width: 16px;
          height: 16px;
          animation: spin 0.8s linear infinite;
        }

        /* Success Screen */
        .order-success-screen {
          padding: 48px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          color: #2C2C2C;
        }

        .success-icon {
          color: #4CAF50;
          margin-bottom: 24px;
        }

        .order-success-screen h2 {
          font-size: 1.6rem;
          font-weight: 700;
          color: #1E3F20;
          margin-bottom: 8px;
          font-family: var(--font-body);
        }

        .success-msg {
          font-size: 0.95rem;
          color: #6B7280;
          max-width: 500px;
          margin-bottom: 32px;
          line-height: 1.6;
          font-family: var(--font-body);
        }

        .success-details-card {
          background-color: white;
          border: 1px solid rgba(30, 63, 32, 0.08);
          border-radius: 8px;
          padding: 20px;
          width: 100%;
          max-width: 480px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
          box-shadow: var(--shadow-micro);
        }

        .success-detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          border-bottom: 1px dashed rgba(0, 0, 0, 0.05);
          padding-bottom: 8px;
          font-family: var(--font-body);
        }

        .success-detail-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .status-badge-pending {
          color: #C07A45;
          font-weight: 700;
        }

        .success-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #1E3F20;
          background-color: #E2EAE5;
          padding: 10px 16px;
          border-radius: 20px;
          margin-bottom: 32px;
          font-weight: 600;
          font-family: var(--font-body);
        }

        .btn-close-success {
          background-color: #1E3F20;
          color: white;
          padding: 12px 32px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          border: none;
          transition: all 0.25s ease;
          font-family: var(--font-body);
        }

        .btn-close-success:hover {
          background-color: #C07A45;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
