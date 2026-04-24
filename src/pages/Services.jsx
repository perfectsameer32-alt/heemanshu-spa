import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Full Body Massage',
      description: 'A classic Swedish-style massage that uses gentle, flowing strokes to relieve tension, improve circulation, and promote deep relaxation.',
      duration: '60 / 90 mins',
      price: '$20 / $24',
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      title: 'Aromatherapy Massage',
      description: 'Combines the benefits of massage with the therapeutic properties of essential oils to enhance physical and emotional well-being.',
      duration: '60 / 90 mins',
      price: '$10 / $15',
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      title: 'Deep Tissue Massage',
      description: 'Focuses on the deeper layers of muscle tissue, aimed at releasing chronic tension and knots. Ideal for sports recovery.',
      duration: '60 / 90 mins',
      price: '$10 / $14',
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      title: 'Luxury Facial Therapy',
      description: 'A deeply hydrating and exfoliating facial treatment customized to your skin type, leaving your skin glowing and refreshed.',
      duration: '45 mins',
      price: '$20',
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      title: 'Sex Service',
      description: 'Many women are not able to orgasm during sex. This is a common problem, but it is not something that you have to live with. I can help you with that. I am a Top rated sex service provider in India.I can do gay sex also for gay people.',
      duration: '120 mins',
      price: '$30',
      image: "/images/service.avif"
    }
  ];

  return (
    <div className="section animate-fade-in" style={{ paddingTop: '8rem' }}>
      <div className="container">
        <div className="text-center mb-8">
          <h1 className="mb-4">Our Services</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            Tailored treatments designed to restore balance to your mind and body.
            Select a service below to book your session.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {services.map((service, index) => (
            <div key={service.id} className={`card delay-${(index % 3 + 1) * 100}`}>
              <div style={{ height: '200px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 className="mb-2">{service.title}</h3>
              <p className="mb-4" style={{ flexGrow: 1 }}>{service.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-light)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                    <Clock size={14} /> {service.duration}
                  </div>
                  <div style={{ fontWeight: '600', color: 'var(--color-secondary-dark)' }}>
                    {service.price}
                  </div>
                </div>
                <Link to={`/booking?service=${encodeURIComponent(service.title)}`} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                  Select
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
