import { Link } from 'react-router-dom';
import { Shield, Award, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="animate-fade-in" style={{ paddingTop: '6rem' }}>
      {/* Bio Section */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div className="about-img-wrapper" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <img
              src="images/spa.jpeg"
              alt="Professional Therapist"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <div>
            <span className="badge mb-4">About Your Therapist</span>
            <h1 className="mb-4">Dedicated to Your Well-being</h1>
            <p className="mb-4 text-lg">
              Hi, I'm Heemanshu. With over 8 years of experience in specialized day spas,sex services and luxury wellness resorts,
              I decided to bring the premium spa and sex experience directly to my clients' homes.
            </p>
            <p className="mb-6">
              I am a certified and licensed massage therapist specializing in Deep Tissue, Aromatherapy,Hard Core sex and Holistic Wellness.
              My approach focuses on individualized care—tailoring every session to target your specific tension points and stressors.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={20} className="logo-icon" /> Certified Massage Therapist (CMT)</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={20} className="logo-icon" /> 8+ Years Professional Experience</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={20} className="logo-icon" /> Top Recommended sex service provider in India</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={20} className="logo-icon" /> Top Rated on Trusted Platforms</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hygiene and Safety */}
      <section className="section bg-surface">
        <div className="container text-center">
          <h2 className="mb-8">Hygiene, Safety, and Comfort</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <Shield size={32} className="logo-icon mb-4" />
              <h3 className="mb-2">Strict Sanitation</h3>
              <p>All equipment, including massage tables and tools, are heavily sanitized with hospital-grade disinfectants before and after every session.</p>
            </div>
            <div className="card">
              <CheckCircle size={32} className="logo-icon mb-4" />
              <h3 className="mb-2">Fresh Linens</h3>
              <p>I bring freshly laundered, premium cotton linens and towels for every single client. You'll never experience anything less than pristine clean.</p>
            </div>
            <div className="card">
              <Award size={32} className="logo-icon mb-4" />
              <h3 className="mb-2">Personal Protection</h3>
              <p>Masks and specific PPE will be worn at all times upon your request, ensuring you feel completely secure in your own space.</p>
            </div>
          </div>
          <div className="mt-8" style={{ marginTop: '3rem' }}>
            <Link to="/booking" className="btn btn-primary">Book with Confidence</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
