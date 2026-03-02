import Card from '../../../../Components/ui/card';

export default function CardList() {
  const perfumes = [
    { id: 1, name: "Bleu de Chanel", brand: "Chanel", price: "7,500", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=400" },
    { id: 2, name: "Chance Eau Tendre", brand: "Chanel", price: "7,200", image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=400" },
    { id: 3, name: "Eros", brand: "Versace", price: "5,200", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=400" },
    { id: 4, name: "Black Opium", brand: "YSL", price: "6,300", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=400" },
    { id: 5, name: "Light Blue", brand: "Dolce & Gabbana", price: "4,900", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=400" },
    { id: 6, name: "English Pear & Freesia", brand: "Jo Malone London", price: "8,900", image: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?q=80&w=400" },
    { id: 7, name: "J'adore", brand: "Dior", price: "8,100", image: "https://images.unsplash.com/photo-1585120040315-2241b774ad0f?q=80&w=400" },
    { id: 8, name: "Cloud", brand: "Ariana Grande", price: "3,500", image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=400" }
  ];

  return (
    <section className="featured-section">
      {/* Decorative Background Elements */}
      <div className="bg-overlay"></div>
      <div className="bg-decoration">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">BEST SELLERS</span>
          <h2 className="section-title">Featured Collection</h2>
          <div className="title-divider"></div>
          <p className="section-subtitle">
            Indulge in our most loved fragrances, curated for those who appreciate the finer things in life.
          </p>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {perfumes.map((p, index) => (
            <div 
              key={p.id} 
              className="card-wrapper"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card {...p} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="section-footer">
          <button className="view-all-btn">
            Explore All Fragrances
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .featured-section {
          position: relative;
          padding: 120px 5%;
          /* BACKGROUND IMAGE: Minimalist White Marble Texture */
          background-image: url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600');
          background-size: cover;
          background-position: center;
          background-attachment: fixed; /* Parallax effect for elegance */
          overflow: hidden;
        }

        /* Overlay para lumutang ang content at magmukhang malinis */
        .bg-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(255, 255, 255, 0.88); /* Subtle white mask */
          z-index: 0;
        }

        .bg-decoration {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .gradient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
        }

        .orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, #d4af37 0%, transparent 70%);
          top: -100px; right: -100px;
        }

        .orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, #c9a962 0%, transparent 70%);
          bottom: -50px; left: -100px;
        }

        .container {
          position: relative;
          z-index: 2;
          max-width: 1300px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-tag {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 5px;
          color: #d4af37; /* Gold Accent */
          margin-bottom: 15px;
          display: block;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 3.5rem;
          color: #1a1a1a;
          margin: 10px 0;
          font-weight: 300;
        }

        .title-divider {
          width: 60px;
          height: 1.5px;
          background: #d4af37;
          margin: 20px auto;
        }

        .section-subtitle {
          font-size: 1rem;
          color: #555;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.8;
          font-style: italic;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          margin-bottom: 70px;
        }

        .card-wrapper {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.8s ease forwards;
        }

        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .view-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          padding: 18px 45px;
          background: #1a1a1a;
          color: #fff;
          border: none;
          font-size: 0.8rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }

        .view-all-btn:hover {
          background: #d4af37;
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(212, 175, 55, 0.3);
        }

        /* RESPONSIVE */
        @media screen and (max-width: 1024px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); }
          .section-title { font-size: 2.8rem; }
        }

        @media screen and (max-width: 600px) {
          .product-grid { grid-template-columns: 1fr; }
          .section-title { font-size: 2.2rem; }
          .featured-section { padding: 80px 20px; }
        }
      `}</style>
    </section>
  );
}