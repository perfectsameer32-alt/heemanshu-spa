import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, HeartPulse } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Sparkles className="logo-icon" size={24} />
            <span>Heemanshu Spa</span>
          </Link>
          <p className="footer-bio">
            Professional home-service spa therapy and sex service bringing relaxation, rejuvenation, and restoration to your doorstep.
          </p>
          <div className="trust-badges mt-4">
            <span className="badge"><ShieldCheck size={16} /> Verified Professional</span>
            <span className="badge"><HeartPulse size={16} /> Hygiene Certified</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/about">About Therapist</Link></li>
            <li><Link to="/reviews">Testimonials</Link></li>
            <li><Link to="/booking">Book Appointment</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact & Hours</h4>
          <p>Mon - Sun: 9:00 AM - 8:00 PM</p>
          <p>Available in Select Locations</p>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} Heemanshu Spa Therapy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
