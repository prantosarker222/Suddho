import React, { useState, useEffect, useMemo } from 'react';
import { Search, ShoppingBag } from 'lucide-react';
import { getProductImage } from '../data/imageHelper';

// Categories list based on screenshot & product catalog
const CATEGORY_TABS = [
  { id: 'all', name_bn: 'সকল পণ্য', name_en: 'All Products' },
  { id: 'superfood', name_bn: 'সুপারফুড', name_en: 'Superfoods' },
  { id: 'spices', name_bn: 'মশলা ও সবজি', name_en: 'Spices' },
  { id: 'dehydrated', name_bn: 'ফল ও ফ্লাওয়ার', name_en: 'Fruits & Flowers' },
  { id: 'wellness', name_bn: 'ভেষজ চা', name_en: 'Herbal Tea' },
  { id: 'innovations', name_bn: 'স্থানীয় উদ্ভাবন', name_en: 'Innovations' },
  { id: 'cosmetics', name_bn: 'প্রাকৃতিক সৌন্দর্য', name_en: 'Cosmetics' },
  { id: 'kitchen', name_bn: 'কিচেন এসেনশিয়াল', name_en: 'Kitchen' }
];

const ProductCard = ({ product, onSecureClick, index }) => {
  // Pad index to 2 digits for numbering (e.g. "01", "02")
  const padIndex = String(index + 1).padStart(2, '0');
  
  // Decide badge based on screenshots
  let badgeText = null;
  if (product.id === 1) badgeText = 'BEST SELLER';
  else if (product.id === 9) badgeText = 'PREMIUM';
  else if (product.badge) badgeText = product.badge;

  return (
    <div className="shuddho-card">
      {/* Upper Half: Sage Green Design Header */}
      <div className="shuddho-card-header">
        {badgeText && (
          <div className={`shuddho-card-badge ${badgeText === 'PREMIUM' ? 'shuddho-card-badge-premium' : ''}`}>
            {badgeText}
          </div>
        )}
        <div className="shuddho-card-number">{padIndex}</div>
      </div>

      {/* Lower Half: Product Details */}
      <div className="shuddho-card-body">
        <div>
          <h3 className="shuddho-card-title-bn">{product.name_bn}</h3>
          <p className="shuddho-card-title-en">{product.name_en}</p>
        </div>

        <div className="shuddho-card-price-row">
          <span className="shuddho-card-price">৳ {product.price}</span>
          <span className="shuddho-card-weight">/ {product.weight_grams}g</span>
        </div>

        <button 
          className="btn-secure-share" 
          onClick={() => onSecureClick(product)}
        >
          <ShoppingBag size={14} />
          <span>Secure My Share</span>
        </button>
      </div>
    </div>
  );
};

const ProductGridPremium = ({ products = [], onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category Match
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      // Search Match (Bengali and English)
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        query === '' ||
        product.name_en.toLowerCase().includes(query) ||
        product.name_bn.includes(searchQuery) ||
        (product.description_en && product.description_en.toLowerCase().includes(query)) ||
        (product.description_bn && product.description_bn.includes(searchQuery));

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Reset visible items when query or category changes
  useEffect(() => {
    setVisibleCount(20);
  }, [selectedCategory, searchQuery]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, filteredProducts.length));
  };

  const remainingCount = filteredProducts.length - displayedProducts.length;
  const progressPercentage = (displayedProducts.length / filteredProducts.length) * 100 || 0;

  return (
    <section id="catalog" className="product-catalog-section">
      <div className="container">
        {/* Section Header Banner */}
        <div className="catalog-header-banner">
          <span className="catalog-tag">মাইক্রো-ব্যাচ ক্যাটালগ • MICRO-BATCH CATALOG</span>
          <h2 className="catalog-main-title">আমাদের সম্পূর্ণ সংগ্রহ</h2>
          <p className="catalog-sub-text">100 premium products • Order triggers fresh production</p>
        </div>

        {/* Search and Filters row */}
        <div className="catalog-controls-row">
          {/* Filters List */}
          <div className="category-pills">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                className={`category-pill ${selectedCategory === tab.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(tab.id)}
              >
                {tab.name_bn}
              </button>
            ))}
          </div>

          {/* Search Input Bar (Capsule design) */}
          <div className="search-bar-container">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="পণ্য খুঁজুন • Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>×</button>
            )}
          </div>
        </div>

        {/* Count details indicator */}
        <div className="catalog-status-text">
          {displayedProducts.length} / {filteredProducts.length} পণ্য দেখানো হচ্ছে — showing {displayedProducts.length} of {filteredProducts.length} products
        </div>

        {/* Grid Container */}
        {displayedProducts.length > 0 ? (
          <div className="products-grid">
            {displayedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onSecureClick={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <h3>কোনো পণ্য পাওয়া যায়নি!</h3>
            <p>আপনার অনুসন্ধান পরিবর্তন করে আবার চেষ্টা করুন।</p>
          </div>
        )}

        {/* Load More Area (Screenshot 2) */}
        {remainingCount > 0 && (
          <div className="load-more-section">
            <span className="load-more-text">
              আরও {remainingCount}টি পণ্য • {remainingCount} more products
            </span>
            <div className="load-more-progress-bg">
              <div className="load-more-progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <button className="btn-load-more" onClick={handleLoadMore}>
              <span>আরও লোড করুন • LOAD MORE</span>
              <span>→</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        .product-catalog-section {
          background-color: #FDFAF3;
          padding: 80px 0;
          border-top: 1px solid rgba(30, 63, 32, 0.05);
        }

        .catalog-header-banner {
          text-align: center;
          margin-bottom: 48px;
        }

        .catalog-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: #C07A45;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .catalog-main-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1E3F20;
          margin-top: 8px;
          margin-bottom: 12px;
          font-family: var(--font-body);
        }

        .catalog-sub-text {
          font-size: 0.95rem;
          color: #6B7280;
        }

        .catalog-controls-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .category-pills {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          max-width: 70%;
        }

        .category-pill {
          background-color: #f3f1ed;
          color: #1E3F20;
          padding: 8px 16px;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 20px;
          transition: all 0.25s ease;
          border: none;
          font-family: var(--font-body);
        }

        .category-pill:hover {
          background-color: #E2EAE5;
        }

        .category-pill.active {
          background-color: #1E3F20;
          color: white;
          box-shadow: 0 4px 12px rgba(30, 63, 32, 0.25);
        }

        .search-bar-container {
          position: relative;
          width: 300px;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          color: #6B7280;
        }

        .search-input {
          width: 100%;
          padding: 10px 16px 10px 44px;
          border: 1px solid rgba(30, 63, 32, 0.1);
          background-color: white;
          border-radius: 24px;
          font-size: 0.85rem;
          outline: none;
          transition: all 0.25s ease;
          font-family: var(--font-body);
        }

        .search-input:focus {
          border-color: #1E3F20;
          box-shadow: 0 0 0 3px rgba(30, 63, 32, 0.08);
        }

        .clear-search-btn {
          position: absolute;
          right: 16px;
          background: none;
          border: none;
          font-size: 1.2rem;
          color: #9CA3AF;
          cursor: pointer;
        }

        .catalog-status-text {
          font-size: 0.85rem;
          color: #6B7280;
          margin-bottom: 24px;
          font-family: var(--font-body);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 24px;
        }

        @media (min-width: 640px) {
          .products-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr)); /* Matches 5 column grid in Screenshot 1 */
          }
        }

        .catalog-empty-state {
          text-align: center;
          padding: 60px 0;
          color: #6B7280;
        }

        .catalog-empty-state h3 {
          color: #1E3F20;
          font-size: 1.4rem;
          margin-bottom: 12px;
          font-family: var(--font-body);
        }

        .load-more-text {
          font-size: 0.8rem;
          font-weight: 600;
          color: #6B7280;
          font-family: var(--font-body);
        }

        @media (max-width: 1024px) {
          .category-pills {
            max-width: 100%;
          }
          .search-bar-container {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductGridPremium;
