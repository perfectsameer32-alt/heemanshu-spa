import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, MapPin, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    postcode: '',
    service: preselectedService,
    date: '',
    time: ''
  });

  const [isServiceable, setIsServiceable] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validZones = ['10001', '10002', '10003', '90210', 'NW1', 'SW1'];

  useEffect(() => {
    if (formData.postcode.length > 3) {
      if (formData.postcode.toLowerCase().includes('x')) {
        setIsServiceable(false);
      } else {
        setIsServiceable(true);
      }
    } else {
      setIsServiceable(true);
    }
  }, [formData.postcode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    
    try {
      // 1. Save data accurately to Supabase Cloud Postgres
      const { error } = await supabase
        .from('bookings')
        .insert([formData]);

      if (error) {
        console.error('Supabase RLS Error:', error);
        throw new Error(error.message);
      }
      
      // 2. Send real-time WhatsApp notification via secure Vercel API backend
      try {
        const notifyResponse = await fetch('/api/notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
        
        if (!notifyResponse.ok) {
          console.error('WhatsApp notification failed:', await notifyResponse.text());
        }
      } catch (notifyErr) {
        console.error('Failed to trigger WhatsApp API:', notifyErr);
      }
      
      setIsSuccess(true);
    } catch (err) {
      console.error('Booking failed:', err);
      setErrorMsg('There was an error processing your booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="section animate-fade-in" style={{ paddingTop: '8rem' }}>
        <div className="container text-center" style={{ maxWidth: '600px' }}>
          <CheckCircle size={64} style={{ color: 'var(--color-secondary)', margin: '0 auto 2rem' }} />
          <h1 className="mb-4">Booking Initialized!</h1>
          <p className="mb-8" style={{ fontSize: '1.25rem' }}>
            Thank you, {formData.name}. Your appointment for a {formData.service} has been securely routed out.
            <br/><br/>
            Our automated system will send a confirmation WhatsApp message to your phone number shortly as soon as the therapist approves the time!
          </p>
          <button onClick={() => window.location.reload()} className="btn btn-outline">
            Book Another Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section animate-fade-in" style={{ paddingTop: '8rem' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="text-center mb-8">
          <h1 className="mb-4">Book Your Appointment</h1>
          <p>
            Fill out the details below. This will securely log your request to Supabase and instantly redirect you to WhatsApp.
          </p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Full Name</label>
                <input required type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} placeholder="Jane Doe" />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input required type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
              </div>

              <div className="form-group">
                <label className="form-label">Service Selection</label>
                <select required name="service" className="form-control" value={formData.service} onChange={handleChange}>
                  <option value="" disabled>Select a service...</option>
                  <option value="Full Body Massage">Full Body Massage</option>
                  <option value="Aromatherapy Massage">Aromatherapy Massage</option>
                  <option value="Deep Tissue Massage">Deep Tissue Massage</option>
                  <option value="Luxury Facial Therapy">Luxury Facial Therapy</option>
                  <option value="Sex Service">Sex Service</option>
                  <option value="Free Trial">Free Trial</option>
                  <option value="Premium Subscription">Premium Subscription</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Date</label>
                <input required type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Time Slot</label>
                <select required name="time" className="form-control" value={formData.time} onChange={handleChange}>
                  <option value="" disabled>Select a time...</option>
                  <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
                  <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
                  <option value="Evening (4PM - 8PM)">Evening (4PM - 8PM)</option>
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Provide Your Address</label>
                <textarea required name="address" className="form-control" rows="3" value={formData.address} onChange={handleChange} placeholder="Street address, Apartment/Suite number"></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">ZIP / Postal Code</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={18} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--color-text-light)' }} />
                  <input required type="text" name="postcode" className="form-control" style={{ paddingLeft: '2.5rem' }} value={formData.postcode} onChange={handleChange} placeholder="e.g. 10001" />
                </div>
                {!isServiceable && (
                  <p style={{ color: '#EF4444', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    Sorry, we currently do not service this area. Please contact us for special requests.
                  </p>
                )}
              </div>
            </div>

            {errorMsg && (
              <div style={{ color: '#EF4444', textAlign: 'center', marginTop: '1rem', padding: '1rem', backgroundColor: '#FEE2E2', borderRadius: '8px' }}>
                {errorMsg}
              </div>
            )}

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button disabled={!isServiceable || isSubmitting} type="submit" className="btn btn-primary btn-full" style={{ padding: '1rem' }}>
                {isSubmitting ? (
                  <><Loader2 className="animate-spin" size={18} /> Connecting to Supabase...</>
                ) : (
                  <>Book via WhatsApp <Send size={18} /></>
                )}
              </button>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', marginTop: '1rem' }}>
                Your data is securely logged to Supabase Edge Database.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
