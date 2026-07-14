import React from 'react';

const Location = () => {
  return (
     <section id="location">
    <div className="location-page">
      <style>{`
        .location-page {
          min-height: 100vh;
          padding: 24px;
          background: linear-gradient(135deg, #f7f3e9 50%, #558467 50%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Arial, sans-serif;
        }

        .location-card {
          width: 100%;
          max-width: 1100px;
          background: #fff;
          border-radius: 24px;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.12);
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        .location-content {
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .eyebrow {
          display: inline-block;
          margin: 0 0 10px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #558467;
        }

        .title {
          margin: 0 0 12px;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          color: #111827;
        }

        .description {
          margin: 0 0 18px;
          font-size: 1rem;
          line-height: 1.7;
          color: #4b5563;
        }

        .info-box {
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 16px 18px;
          background: #f9fafb;
        }

        .info-box h2 {
          margin: 0 0 10px;
          font-size: 1.05rem;
          color: #111827;
        }

        .info-box p {
          margin: 6px 0;
          color: #374151;
        }

        .map-wrap {
          min-height: 320px;
          background: #e0e7ff;
        }

        .map {
          width: 100%;
          height: 100%;
          min-height: 320px;
          border: 0;
        }

        @media (max-width: 768px) {
          .location-page {
            padding: 16px;
          }

          .location-card {
            grid-template-columns: 1fr;
          }

          .location-content {
            padding: 24px;
          }
        }
      `}</style>
   
      <div className="location-card">
        <div className="location-content">
          <p className="eyebrow">Visit us</p>
          <h1 className="title">Our Location</h1>
          <p className="description">
            We’re proudly located in the city center, making it easy to stop by for a quick visit or a long stay.
          </p>

          <div className="info-box">
            <h2>Find us</h2>
            <p>123 Market Street</p>
            <p>Downtown District</p>
            <p>Open daily • 9:00 AM – 12:00 PM</p>
          </div>
        </div>

        <div className="map-wrap">
          <iframe
            className="map"
            title="Location Map"
            src="https://www.google.com/maps?q=123%20Market%20Street%20Downtown&z=14&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
    </section>
  );
};

export default Location;
