import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, ArrowRight } from 'lucide-react';
import { getProductImage, getHeroImage } from '../data/imageHelper';

const HeroSlider = ({ onPreOrder }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef(null);

  // High-fidelity slide definitions based on screenshots
  const slides = [
    {
      id: 1,
      sku: 'MORINGA-001',
      name_en: 'Moringa Leaf Powder',
      name_bn: 'সজনে পাতা গুঁড়ো',
      tag: 'BATCH #048 • PROCESSING',
      headline_bn: 'শতভাগ খাঁটি সজনে পাতা গুঁড়ো — সরাসরি মাটির শিকড় থেকে।',
      headline_en: 'Premium Moringa Leaf Powder. Sourced directly from our organic micro-farms and solar-dehydrated to preserve vital nutrients.',
      button_text: 'Pre-Order Instantly',
      price: 450,
      weight_grams: 100,
      shares_secured: 144,
      shares_available: 200,
      image: 'https://images.unsplash.com/photo-1622484211148-716598e04044?w=1200&q=80', // scoop of green powder
      type: 'glass-left',
    },
    {
      id: 2,
      sku: 'DEHYDRATED-LEMON-001',
      name_en: 'Dehydrated Lemon Slices',
      name_bn: 'ডিহাইড্রেটেড লেবুর স্লাইস',
      tag: 'DEHYDRATED LEMON SLICES - 80G - ৳ 340',
      headline_bn: 'ডিহাইড্রেটেড লেবুর স্লাইস',
      headline_en: 'যান্ত্রিকতাহীন প্রাকৃতিক ডিটক্স। MECHANICALLY-FREE NATURAL DETOX',
      button_text: 'SECURE NEXT BATCH',
      price: 340,
      weight_grams: 80,
      shares_secured: 82,
      shares_available: 120,
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=1200&q=80', // orange/lemon slices
      type: 'full-bleed',
    },
    {
      id: 3,
      sku: 'HIBISCUS-TEA-001',
      name_en: 'Dried Hibiscus Flowers',
      name_bn: 'শুকনো জবা ফুল',
      tag: 'DRIED HIBISCUS - 100G - ৳ 580',
      headline_bn: 'শুকনো জবা ফুল (Hibiscus)',
      headline_en: 'শতভাগ খাঁটি শুকনো জবা ফুল। প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ হার্ট-ফ্রেন্ডলি চা।',
      button_text: 'SECURE NEXT BATCH',
      price: 580,
      weight_grams: 100,
      shares_secured: 128,
      shares_available: 190,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&q=80', // hibiscus flowers/tea
      type: 'full-bleed',
    }
  ];

  // Auto-scroll every 6 seconds
  useEffect(() => {
    if (!isAutoPlay) return;
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlay]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAutoPlay(true), 8000);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAutoPlay(true), 8000);
  };

  const current = slides[currentSlide];

  return (
    <div className="hero-slider-wrapper">
      {/* Announcement Marquee Ticker */}
      <div className="marquee-ticker">
        <div className="marquee-content">
          <span>নতুন ব্যাচ লোডিং — ৭২ ঘণ্টার মধ্যে শিপমেন্ট — NEW BATCH LOADING — SHIPS WITHIN 72 HRS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <span>নতুন ব্যাচ লোডিং — ৭২ ঘণ্টার মধ্যে শিপমেন্ট — NEW BATCH LOADING — SHIPS WITHIN 72 HRS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <span>নতুন ব্যাচ লোডিং — ৭২ ঘণ্টার মধ্যে শিপমেন্ট — NEW BATCH LOADING — SHIPS WITHIN 72 HRS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
        </div>
      </div>

      {/* Main Slider Container */}
      <div className="hero-slider">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const percentage = Math.round((slide.shares_secured / slide.shares_available) * 100);

          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Dark dim overlay for better contrast */}
              <div className="hero-overlay"></div>

              <div className="container hero-container-grid">
                {slide.type === 'glass-left' ? (
                  /* Slide Type 1: Left-hand Glassmorphism (Screenshot 4) */
                  <div className="glass-hero-card">
                    <span className="glass-hero-tag">{slide.tag}</span>
                    <h1 className="glass-hero-title">{slide.headline_bn}</h1>
                    <p className="glass-hero-desc">{slide.headline_en}</p>
                    
                    {/* Pre-order action & Reservation progress */}
                    <div className="glass-hero-action-row">
                      <button
                        className="btn-preorder-instantly"
                        onClick={() => onPreOrder(slide)}
                      >
                        {slide.button_text}
                      </button>
                      <div className="glass-hero-progress-block">
                        <div className="glass-hero-progress-text">
                          <span>{percentage}% Reserved</span>
                          <span className="glass-hero-progress-secured">{slide.shares_secured} / {slide.shares_available} shares</span>
                        </div>
                        <div className="glass-hero-progress-bar">
                          <div className="glass-hero-progress-fill" style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Slide Type 2: Centered Full-Bleed Content (Screenshot 3) */
                  <div className="fullbleed-hero-content">
                    <span className="fullbleed-hero-tag">{slide.tag}</span>
                    <h1 className="fullbleed-hero-title">{slide.headline_bn}</h1>
                    <p className="fullbleed-hero-desc">{slide.headline_en}</p>
                    
                    <div className="fullbleed-action-block">
                      <button
                        className="btn-secure-next-batch"
                        onClick={() => onPreOrder(slide)}
                      >
                        <span>{slide.button_text}</span>
                        <ArrowRight size={18} />
                      </button>
                      <span className="fullbleed-subaction-text">অর্ডারের পরই উৎপাদন শুরু - Zero Pre-Stock</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button className="slider-arrow arrow-left" onClick={handlePrev} aria-label="Previous slide">
          <ChevronLeft size={24} />
        </button>
        <button className="slider-arrow arrow-right" onClick={handleNext} aria-label="Next slide">
          <ChevronRight size={24} />
        </button>

        {/* Slider Bottom Elements */}
        <div className="slider-bottom-bar container">
          {/* Dot Indicators */}
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => {
                  setIsAutoPlay(false);
                  setCurrentSlide(index);
                  setTimeout(() => setIsAutoPlay(true), 8000);
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Slide counter (Screenshot 3 bottom right) */}
          <div className="slide-counter">
            0{currentSlide + 1} / 0{slides.length}
          </div>
        </div>
      </div>

      <style>{`
        .hero-slider-wrapper {
          display: flex;
          flex-direction: column;
          width: 100%;
          position: relative;
        }

        .hero-slider {
          position: relative;
          height: 600px;
          width: 100%;
          overflow: hidden;
          background-color: #1e3f20;
        }

        .hero-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1;
          display: flex;
          align-items: center;
        }

        .hero-slide.active {
          opacity: 1;
          z-index: 10;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.2) 100%);
          z-index: 2;
        }

        .hero-container-grid {
          position: relative;
          z-index: 10;
          height: 100%;
          display: flex;
          align-items: center;
          width: 100%;
        }

        /* Glassmorphism Card (Slide 1) */
        .glass-hero-card {
          background: rgba(30, 63, 32, 0.25);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 40px;
          border-radius: 20px;
          max-width: 620px;
          color: white;
          animation: slideUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }

        .glass-hero-tag {
          background-color: #C07A45;
          color: white;
          padding: 6px 14px;
          font-size: 0.75rem;
          font-weight: 700;
          border-radius: 4px;
          letter-spacing: 1px;
          display: inline-block;
          margin-bottom: 20px;
          text-transform: uppercase;
        }

        .glass-hero-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: white;
          line-height: 1.3;
          margin-bottom: 16px;
          font-family: var(--font-body);
        }

        .glass-hero-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: 30px;
        }

        .glass-hero-action-row {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .btn-preorder-instantly {
          background-color: #1E3F20;
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 12px 28px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 0.9rem;
          transition: all 0.25s ease;
          box-shadow: 0 4px 12px rgba(30, 63, 32, 0.4);
        }

        .btn-preorder-instantly:hover {
          background-color: #C07A45;
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(192, 122, 69, 0.4);
        }

        .glass-hero-progress-block {
          flex-grow: 1;
          min-width: 200px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .glass-hero-progress-text {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
        }

        .glass-hero-progress-secured {
          color: rgba(255, 255, 255, 0.7);
        }

        .glass-hero-progress-bar {
          height: 6px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          overflow: hidden;
        }

        .glass-hero-progress-fill {
          height: 100%;
          background-color: #C07A45;
          border-radius: 3px;
          transition: width 0.8s ease;
        }

        /* Full Bleed Centered (Slide 2, 3) */
        .fullbleed-hero-content {
          color: white;
          max-width: 700px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          animation: slideUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        .fullbleed-hero-tag {
          font-size: 0.85rem;
          font-weight: 700;
          color: #FDFAF3;
          border-bottom: 2px solid #C07A45;
          padding-bottom: 4px;
          margin-bottom: 24px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }

        .fullbleed-hero-title {
          font-size: 3rem;
          font-weight: 700;
          color: white;
          line-height: 1.25;
          margin-bottom: 16px;
          font-family: var(--font-body);
        }

        .fullbleed-hero-desc {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 32px;
          font-family: var(--font-body);
        }

        .fullbleed-action-block {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .btn-secure-next-batch {
          background-color: #C07A45;
          color: white;
          padding: 14px 32px;
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: 4px;
          display: flex;
          align-items: center;
          gap: 12px;
          text-transform: uppercase;
          transition: all 0.25s ease;
        }

        .btn-secure-next-batch:hover {
          background-color: #1E3F20;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .fullbleed-subaction-text {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.7);
          font-style: italic;
          font-family: var(--font-body);
        }

        /* Navigation Arrows */
        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.15);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }

        .slider-arrow:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-50%) scale(1.1);
        }

        .arrow-left {
          left: 32px;
        }

        .arrow-right {
          right: 32px;
        }

        /* Bottom Bar */
        .slider-bottom-bar {
          position: absolute;
          bottom: 32px;
          left: 0;
          right: 0;
          z-index: 20;
          display: flex;
          justify-content: space-between;
          align-items: center;
          pointer-events: none;
        }

        .slider-dots {
          display: flex;
          gap: 10px;
          pointer-events: auto;
        }

        .slider-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.4);
          transition: all 0.3s ease;
          border: none;
          padding: 0;
        }

        .slider-dot.active {
          background-color: #C07A45;
          width: 32px;
          border-radius: 4px;
        }

        .slide-counter {
          color: white;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          .hero-slider {
            height: 500px;
          }
          .glass-hero-card {
            padding: 24px;
            margin: 0 16px;
          }
          .glass-hero-title {
            font-size: 1.6rem;
          }
          .fullbleed-hero-title {
            font-size: 2rem;
          }
          .slider-arrow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
