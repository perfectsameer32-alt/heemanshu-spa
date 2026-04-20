import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Pricing = () => {
  return (
    <div className="section animate-fade-in" style={{ paddingTop: '8rem', backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        <div className="text-center mb-8">
          <span className="badge mb-4">Membership Plans</span>
          <h1 className="mb-4">Simple, Transparent Pricing</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            Choose the perfect plan for your relaxation journey. Whether you want to test the waters or commit to regular wellness, we have you covered.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Free Trial Card */}
          <div className="card delay-100" style={{ border: '2px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
            <h3 className="mb-2">Free Trial</h3>
            <p className="mb-4 text-light">Perfect for first-time clients.</p>
            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
              $0 <span style={{ fontSize: '1rem', color: 'var(--color-text-light)', fontWeight: '400' }}>/ first session</span>
            </div>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', flexGrow: 1 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> 30-Minute Intro Massage
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Deep Tissue or Aromatherapy
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Premium Oils Included
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
                <CheckCircle size={18} color="var(--color-border)" /> Priority Booking Slots
              </li>
            </ul>
            
            <Link to="/booking?service=Free+Trial" className="btn btn-outline" style={{ display: 'block', textAlign: 'center', width: '100%' }}>
              Start Free Trial
            </Link>
          </div>

          {/* Premium Subscription Card */}
          <div className="card delay-200" style={{ border: '2px solid var(--color-secondary)', position: 'relative', backgroundColor: 'var(--color-background)' }}>
            <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--color-secondary)', color: 'white', padding: '0.25rem 1rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '600' }}>
              Most Popular
            </div>
            <h3 className="mb-2">Premium Subscription</h3>
            <p className="mb-4 text-light">For dedicated wellness and relaxation.</p>
            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
              $100 <span style={{ fontSize: '1rem', color: 'var(--color-text-light)', fontWeight: '400' }}>/ month</span>
            </div>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', flexGrow: 1 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> 2x 60-Minute Sessions / Mo
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Any Service of Choice
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Custom Aromatherapy Blends
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Priority Booking Slots
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-secondary)" /> Roll-over unused sessions
              </li>
            </ul>
            
            <Link to="/booking?service=Premium+Subscription" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', width: '100%' }}>
              Subscribe Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Pricing;
