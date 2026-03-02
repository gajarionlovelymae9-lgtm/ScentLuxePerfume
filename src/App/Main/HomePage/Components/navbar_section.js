import React, { useState, useEffect } from 'react';

export default function NavbarSection() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`home-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* LOGO */}
        <div className="logo">
          SCENT<span>LUXE</span>
        </div>

        {/* CENTER LINKS - Based on Wireframe */}
        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <li><a href="#home">HOME</a></li>
          <li><a href="#shop">SHOP</a></li>
          <li><a href="#collection">COLLECTION</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>

        {/* RIGHT ICONS - Search, Heart, Cart */}
        <div className="nav-icons">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn hide-mobile">♡</button>
          <div className="cart-wrapper">
            <button className="icon-btn">🛒</button>
            <span className="badge">0</span>
          </div>
          {/* HAMBURGER FOR MOBILE */}
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .home-nav {
          position: fixed;
          top: 0;
          width: 100%;
          padding: 25px 8%;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          color: white;
          background: transparent;
        }

        /* Scrolled State: Glassmorphism Effect */
        .home-nav.scrolled {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          color: #111;
          padding: 15px 8%;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }

        .logo {
          font-size: 1.5rem;
          letter-spacing: 5px;
          font-weight: 300;
          cursor: pointer;
        }

        .logo span {
          font-weight: 800;
          color: #d4af37; /* Gold Accent */
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 35px;
        }

        .nav-links a {
          text-decoration: none;
          color: inherit;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 2px;
          position: relative;
          transition: 0.3s;
        }

        /* Underline Hover Animation */
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -5px;
          left: 0;
          background: #d4af37;
          transition: 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-icons {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-btn {
          background: none;
          border: none;
          color: inherit;
          font-size: 1.2rem;
          cursor: pointer;
          transition: 0.3s;
        }

        .icon-btn:hover {
          transform: translateY(-2px);
          color: #d4af37;
        }

        .cart-wrapper {
          position: relative;
        }

        .badge {
          position: absolute;
          top: -8px;
          right: -10px;
          background: #d4af37;
          color: white;
          font-size: 0.6rem;
          padding: 2px 6px;
          border-radius: 50%;
          font-weight: bold;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: inherit;
          cursor: pointer;
        }

        /* RESPONSIVE DESIGN */
        @media screen and (max-width: 1024px) {
          .nav-links { gap: 20px; }
        }

        @media screen and (max-width: 834px) {
          .menu-toggle { display: block; }
          .hide-mobile { display: none; }
          
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            flex-direction: column;
            align-items: center;
            padding: 40px 0;
            gap: 25px;
            color: black;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            transform: translateY(-150%);
            transition: 0.5s ease-in-out;
          }

          .nav-links.open {
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}