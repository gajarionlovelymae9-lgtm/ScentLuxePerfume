import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Brand Information */}
        <div className="footer-brand">
          <h3>SCENTLUXE</h3>
          <p>
            Crafting memories through scent. Your premier destination for 
            authentic and world-class luxury fragrances.
          </p>
          <div className="social-simple">
            {/* Pwede mo lagyan ng icons dito soon */}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-links">
          <h4>Client Services</h4>
          <ul>
            {/* Pinalitan ang # ng valid paths */}
            <li><a href="/">Track Order</a></li>
            <li><a href="/">Shipping & Returns</a></li>
            <li><a href="/">Authenticity Guarantee</a></li>
            <li><a href="/">Contact Us</a></li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div className="footer-newsletter">
          <h4>The Scent Circle</h4>
          <p>Sign up to receive updates on new arrivals and exclusive boutique events.</p>
          <div className="subscribe-box">
            <input type="email" placeholder="Your Email Address" />
            <button type="button">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Copyright and Legal */}
      <div className="footer-bottom">
        <p>&copy; 2026 SCENTLUXE PHILIPPINES. ALL RIGHTS RESERVED.</p>
        <div className="footer-legal">
          {/* Pinalitan ang # ng / */}
          <a href="/" style={{color: '#555', textDecoration: 'none', marginRight: '20px'}}>Privacy Policy</a>
          <a href="/" style={{color: '#555', textDecoration: 'none'}}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}