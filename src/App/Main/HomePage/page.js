import NavbarSection from './Components/navbar_section';
import Hero from './Components/hero';
import DealOfTheWeek from './Components/deal_of_the_week';
import CardList from './Components/cardlist';
import Footer from '../../../Components/ui/footer';

export default function HomePage() {
  return (
    <div className="layout-wrapper">
      <NavbarSection />
      <Hero />
      
      <main className="container">
        <section className="section-spacing">
          <DealOfTheWeek />
        </section>

        <section className="section-spacing">
          <h2 className="section-title">Our Exquisite Collection</h2>
          <CardList />
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .layout-wrapper { background: #fff; }
        .container { 
          max-width: 1440px; 
          margin: 0 auto; 
          padding: 0 5%; 
        }
        .section-spacing { padding: 80px 0; }
        .section-title { 
          text-align: center; 
          font-family: 'Serif', serif; 
          font-size: 2.5rem; 
          margin-bottom: 50px; 
          letter-spacing: 2px;
        }

        /* Responsive Title */
        @media (max-width: 768px) {
          .section-title { font-size: 1.8rem; }
          .section-spacing { padding: 40px 0; }
        }
      `}</style>
    </div>
  );
}