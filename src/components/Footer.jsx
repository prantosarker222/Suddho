import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="shuddho-footer">
      <div className="container footer-grid">
        {/* Brand Description Column (Screenshot 2 left) */}
        <div className="footer-brand">
          <div className="footer-logo-row">
            <div className="logo-badge">শুদ্ধ</div>
            <div className="logo-meta">
              <span className="logo-name-bn">শুদ্ধ</span>
              <span className="logo-tagline">PURE · UNCOMPROMISED · SACRED</span>
            </div>
          </div>
          <p className="footer-description-bn">
            বাংলাদেশের গ্রামীণ মাটি থেকে সংগৃহীত, সূর্যের আলোয় শুকানো, এবং সরাসরি আপনার কাছে পৌঁছে দেওয়া — প্রতিটি ব্যাচ, তাজা।
          </p>
        </div>
        
        {/* Catalog Links Column (Screenshot 2 center) */}
        <div className="footer-links-col">
          <h4>ক্যাটালগ</h4>
          <ul>
            <li><a href="#catalog">সুপারফুড পাউডার</a></li>
            <li><a href="#catalog">মশলা ও সবজি</a></li>
            <li><a href="#catalog">ডিহাইড্রেটেড ফল</a></li>
            <li><a href="#catalog">ভেষজ চা</a></li>
            <li><a href="#catalog">প্রাকৃতিক সৌন্দর্য</a></li>
          </ul>
        </div>
        
        {/* Brand Links Column (Screenshot 2 right) */}
        <div className="footer-links-col">
          <h4>ব্র্যান্ড</h4>
          <ul>
            <li><a href="#story">আমাদের গল্প</a></li>
            <li><a href="#promise">উৎপাদন পদ্ধতি</a></li>
            <li><a href="#promise">ট্রেসেবিলিটি</a></li>
            <li><a href="#contact">যোগাযোগ</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar (Screenshot 2 bottom) */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-flex">
          <span className="copyright-text">
            © ২০২৬ শুদ্ধ - Shuddho. Zero-stock • Order-first • Solar-dried.
          </span>
          <span className="integrity-text">
            Made with integrity in Bangladesh
          </span>
        </div>
      </div>

      <style>{`
        .shuddho-footer {
          background-color: #1E3F20; /* Deep Forest Green from Screenshot 2 */
          color: white;
          padding: 60px 0 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          padding-bottom: 40px;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 440px;
        }

        .footer-logo-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-meta {
          display: flex;
          flex-direction: column;
        }

        .logo-name-bn {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
          font-family: var(--font-body);
        }

        .logo-tagline {
          font-size: 0.65rem;
          color: #C07A45; /* Orange accent */
          font-weight: 700;
          letter-spacing: 1px;
        }

        .footer-description-bn {
          font-size: 0.9rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.75);
          font-family: var(--font-body);
        }

        .footer-links-col h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #C07A45;
          margin-bottom: 18px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-family: var(--font-body);
        }

        .footer-links-col ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links-col ul a {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
          transition: all 0.2s ease;
          font-family: var(--font-body);
          text-decoration: none;
        }

        .footer-links-col ul a:hover {
          color: white;
          padding-left: 4px;
        }

        .footer-bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 24px 0;
          background-color: #152813;
        }

        .footer-bottom-flex {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          justify-content: space-between;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.6);
        }

        @media (min-width: 768px) {
          .footer-bottom-flex {
            flex-direction: row;
            gap: 0;
          }
        }

        .copyright-text, .integrity-text {
          font-family: var(--font-body);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
