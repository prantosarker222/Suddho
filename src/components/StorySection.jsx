import './StorySection.css';

const StorySection = () => {
  return (
    <section className="story-section section-padding">
      <div className="container story-container">
        <div className="story-content">
          <h2 className="story-title">
            Why We Don't Keep Stock.
            <span className="story-bengali">আমরা কেন স্টক রাখি না</span>
          </h2>
          <p className="story-text">
            Stale food loses its soul. At Shuddho, every order triggers a fresh processing cycle in our village hubs. 
          </p>
          <p className="story-text">
            We craft your superfoods only when you ask for them, ensuring unparalleled freshness, aroma, and nutrient density. You pre-order, we harvest, we process, and we deliver.
          </p>
          <button className="btn-outline">Read Our Story</button>
        </div>
        <div className="story-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Solar drying process" 
            className="story-image"
          />
          <div className="experience-badge">
            <span className="years">Zero</span>
            <span className="label">Inventory<br/>Model</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
