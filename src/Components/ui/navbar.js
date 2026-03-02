export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">SCENT<b>LUXE</b></div>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
        </div>
        <div className="nav-icons">
          <span>Search</span>
          <span>Cart (0)</span>
        </div>
      </div>
      <style jsx>{`
        .navbar { background: white; border-bottom: 1px solid #eee; padding: 15px 5%; }
        .nav-container { display: flex; justify-content: space-between; align-items: center; max-width: 1440px; margin: 0 auto; }
        .logo { font-size: 1.2rem; letter-spacing: 2px; color: #111; }
        .nav-links a { margin: 0 15px; text-decoration: none; color: #555; font-size: 0.9rem; }
        @media (max-width: 834px) { .nav-links { display: none; } }
      `}</style>
    </nav>
  );
}