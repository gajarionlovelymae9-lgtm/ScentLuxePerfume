export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-sub">ESTABLISHED 2026</span>
          <h1>Elegance in Every Drop</h1>
          <p>Experience the art of perfumery with our curated luxury scents.</p>
          <div className="hero-btns">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-outline">Our Story</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          height: 100vh;
          background: url('https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1600') center/cover no-repeat;
          position: relative;
        }
        .hero-overlay {
          height: 100%;
          width: 100%;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
        }
        .hero-content { max-width: 800px; padding: 20px; }
        .hero-sub { letter-spacing: 4px; font-size: 0.9rem; }
        h1 { font-size: 4rem; font-family: 'Serif', serif; margin: 20px 0; }
        p { font-size: 1.2rem; margin-bottom: 30px; opacity: 0.9; }
        .hero-btns { display: flex; gap: 20px; justify-content: center; }
        button { padding: 15px 35px; border-radius: 0; cursor: pointer; font-weight: bold; transition: 0.3s; }
        .btn-primary { background: #d4af37; border: none; color: white; }
        .btn-outline { background: transparent; border: 1px solid white; color: white; }
        
        /* Breakpoints */
        @media (max-width: 1024px) { h1 { font-size: 3rem; } }
        @media (max-width: 480px) { 
          h1 { font-size: 2.2rem; }
          .hero-btns { flex-direction: column; gap: 10px; }
        }
      `}</style>
    </section>
  );
}