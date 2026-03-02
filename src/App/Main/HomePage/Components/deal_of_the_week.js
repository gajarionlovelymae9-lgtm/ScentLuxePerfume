import React, { useState, useEffect } from 'react';
import './deal_of_the_week.css';

export default function DealOfTheWeek() {
  const [timeLeft, setTimeLeft] = useState({ days: 2, hrs: 14, mins: 30, secs: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hrs, mins, secs } = prev;
        secs--;
        if (secs < 0) { secs = 59; mins--; }
        if (mins < 0) { mins = 59; hrs--; }
        if (hrs < 0) { hrs = 23; days--; }
        if (days < 0) return { days: 0, hrs: 0, mins: 0, secs: 0 };
        return { days, hrs, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <section className="deal-section">
      {/* Background Layer */}
      <div className="bg-overlay"></div>

      <div className="deal-container">
        {/* Left Side: Image */}
        <div className="deal-image-wrapper">
          <div className="image-frame">
            <img 
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600" 
              alt="Luxury Perfume" 
            />
          </div>
          <div className="discount-badge">
            <span className="badge-percent">30%</span>
            <span className="badge-text">OFF</span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="deal-content">
          <div className="content-header">
            <span className="subtitle">
              <span className="subtitle-line"></span>
              Limited Time Offer
              <span className="subtitle-line"></span>
            </span>
            <h2 className="title"><span className="title-accent">Deal</span> of the Week</h2>
            <p className="description">
              Elevate your daily ritual with our signature fragrance. 
              Experience the art of perfumery with this week's exclusive offer.
            </p>
          </div>

          <div className="timer-container">
            <div className="timer">
              <div className="t-box">
                <div className="t-value">{formatNumber(timeLeft.days)}</div>
                <div className="t-label">Days</div>
              </div>
              <span className="t-separator">:</span>
              <div className="t-box">
                <div className="t-value">{formatNumber(timeLeft.hrs)}</div>
                <div className="t-label">Hrs</div>
              </div>
              <span className="t-separator">:</span>
              <div className="t-box">
                <div className="t-value">{formatNumber(timeLeft.mins)}</div>
                <div className="t-label">Mins</div>
              </div>
              <span className="t-separator">:</span>
              <div className="t-box">
                <div className="t-value">{formatNumber(timeLeft.secs)}</div>
                <div className="t-label">Secs</div>
              </div>
            </div>
          </div>

          <div className="cta-group">
            <button className="deal-btn primary">Claim This Deal</button>
            <button className="deal-btn secondary">View Details</button>
          </div>

          <div className="trust-badges">
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>100% Authentic</span>
            </div>
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span>Luxury Packaging</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}