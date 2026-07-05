import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ cartCount = 0, onCartClick, onSearchClick }) => {
  return (
    <>
      <nav className="navbar container">
        {/* Left Side: Logo */}
        <div className="nav-left">
          <a href="#" className="logo-container">
            <div className="logo-badge">শুদ্ধ</div>
            <span className="logo-text">SHUDDHO</span>
          </a>
        </div>

        {/* Center: Navigation Links */}
        <div className="nav-center">
          <a href="#catalog" className="nav-link-bn">ক্যাটালগ</a>
          <a href="#story" className="nav-link-bn">আমাদের গল্প</a>
          <a href="#promise" className="nav-link-bn">পদ্ধতি</a>
          <a href="#contact" className="nav-link-bn">যোগাযোগ</a>
        </div>

        {/* Right Side: Search and Order Button */}
        <div className="nav-right">
          <button className="nav-search-btn" onClick={onSearchClick} aria-label="Search products">
            <Search className="nav-icon" />
          </button>
          
          <button className="btn-order-nav" onClick={onCartClick}>
            <ShoppingBag size={18} />
            <span>অর্ডার</span>
            {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
          </button>
        </div>
      </nav>
      
      {/* Embedded CSS overrides to keep components stylized exactly like the screenshot */}
      <style>{`
        .logo-container {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        
        .logo-badge {
          background-color: #1E3F20; /* Deep Forest Green */
          color: white;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          box-shadow: 0 2px 8px rgba(30, 63, 32, 0.2);
        }
        
        .logo-text {
          font-size: 1.15rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          color: #1E3F20;
          font-family: var(--font-body);
        }
        
        .nav-center {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        
        .nav-link-bn {
          font-size: 0.95rem;
          font-weight: 500;
          color: #2C2C2C;
          transition: color 0.25s ease;
          font-family: var(--font-body);
        }
        
        .nav-link-bn:hover {
          color: #C07A45; /* Terracotta hover */
        }
        
        .nav-search-btn {
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2C2C2C;
          transition: color 0.25s ease;
        }
        
        .nav-search-btn:hover {
          color: #C07A45;
        }
        
        .btn-order-nav {
          background-color: #C07A45; /* Terracotta background */
          color: white;
          border: none;
          border-radius: 4px;
          padding: 8px 18px;
          font-weight: 600;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.25s ease;
          position: relative;
        }
        
        .btn-order-nav:hover {
          background-color: #A86535;
          transform: translateY(-1px);
        }
        
        .nav-cart-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background-color: #1E3F20;
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid white;
        }
        
        @media (max-width: 768px) {
          .nav-center {
            display: none;
          }
          .logo-text {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
