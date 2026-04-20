import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home animate-fade-in">
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge mb-4">Premium Home Spa and Sex Services</span>
            <h1 className="mb-6">Relax. Rejuvenate. Restore.</h1>
            <p className="hero-subtitle mb-8">
              Experience luxurious, professional spa therapies and sex services in the comfort and safety of your own home.
            </p>
            <div className="hero-btns">
              <Link to="/booking" className="btn btn-primary">
                Book Now <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                View Services
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Relaxing Spa Atmosphere" />
            </div>
            <div className="floating-card c1">
              <span className="star">★</span> 4.9/5 Average Rating
            </div>
            <div className="floating-card c2">
              Certified Therapist
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface text-center">
        <div className="container">
          <h2 className="mb-8">Why Choose Heemanshu spa?</h2>
          <div className="features-grid">
            <div className="feature-card delay-100">
              <div className="feature-icon mb-4">✨</div>
              <h3 className="mb-2">Premium Experience</h3>
              <p>Top-tier oils, tables, and ambient music brought directly to your living room.</p>
            </div>
            <div className="feature-card delay-200">
              <div className="feature-icon mb-4">🛡️</div>
              <h3 className="mb-2">Hygiene First</h3>
              <p>Strict sanitation protocols, fresh linens, and PPE worn upon request.</p>
            </div>
            <div className="feature-card delay-300">
              <div className="feature-icon mb-4">⏱️</div>
              <h3 className="mb-2">Time Saving</h3>
              <p>Skip the commute. We work around your schedule to deliver pure relaxation.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
