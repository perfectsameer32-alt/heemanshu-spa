import { Star } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Emily R.',
      service: 'Deep Tissue Massage',
      date: 'Over a month ago',
      content: 'Absolutely incredible experience. Heemanshu created a fully immersive spa environment right in my living room. He targeted all my back knots perfectly. High recommending!',
      rating: 5
    },
    {
      id: 2,
      name: 'Jessica M.',
      service: 'Aromatherapy Massage',
      date: '2 weeks ago',
      content: 'The most relaxed I have felt all year. The oils smelt divine, and the hygiene standards were impeccable. Will definitely be booking a monthly session.',
      rating: 5
    },
    {
      id: 3,
      name: 'Michael T.',
      service: 'Full Body Massage',
      date: '1 week ago',
      content: 'Professional, punctual, and highly skilled. It is so convenient not having to drive home after a relaxing massage. Worth every penny.',
      rating: 5
    },
    {
      id: 4,
      name: 'Sara W.',
      service: 'Luxury Facial Therapy',
      date: 'Just now',
      content: 'My skin has literally never looked this glowing. The products used felt very premium and Sarah was so gentle. Pure luxury at home.',
      rating: 5
    }
  ];

  return (
    <div className="section animate-fade-in" style={{ paddingTop: '8rem', backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        <div className="text-center mb-8">
          <h1 className="mb-4">Client Testimonials</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            Don't just take our word for it. Read what our deeply relaxed clients have to say about their Heemanshu Spa experience.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {reviews.map((review, index) => (
            <div key={review.id} className={`card delay-${(index % 4 + 1) * 100}`} style={{ backgroundColor: 'var(--color-background)' }}>
              <div style={{ display: 'flex', gap: '0.25rem', color: '#F59E0B', marginBottom: '1rem' }}>
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--color-text)' }}>
                "{review.content}"
              </p>
              <div style={{ marginTop: 'auto' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{review.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                  <span>{review.service}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
