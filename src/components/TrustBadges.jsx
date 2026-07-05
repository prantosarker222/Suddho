import { ShieldCheck, CreditCard, Award } from 'lucide-react';
import './TrustBadges.css';

const TrustBadges = () => {
  return (
    <section className="trust-badges section-padding">
      <div className="container text-center">
        <h2 className="trust-title">
          Our Promise of Purity
          <span className="trust-bengali">আমাদের বিশুদ্ধতার প্রতিশ্রুতি</span>
        </h2>
        
        <div className="badges-grid">
          <div className="badge-item">
            <ShieldCheck className="badge-icon" />
            <h4>100% Pure Guarantee</h4>
            <p>Easy refunds if the quality doesn't meet your standard.</p>
          </div>
          
          <div className="badge-item">
            <CreditCard className="badge-icon" />
            <h4>Secure Payments</h4>
            <p>bKash & Nagad Verified Integration for safe advance payment.</p>
          </div>
          
          <div className="badge-item">
            <Award className="badge-icon" />
            <h4>BFSA Certified</h4>
            <p>Adhering to the highest hygiene standards in processing.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
