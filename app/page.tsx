// app/page.jsx
import "./globals.css"; // or "./home.css" if you prefer a separate file

export const metadata = {
  title: "24/7 Sourcing BD – Garments Buying House in Bangladesh",
  description:
    "24/7 Sourcing BD is a garments buying house in Bangladesh, providing apparel sourcing, product development, merchandising, and quality control for international brands and importers.",
};

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <nav className="nav">
          <div className="logo">24/7 Sourcing BD</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <h1>Your Trusted Garments Buying House in Bangladesh</h1>
          <p>
            We connect global fashion brands with reliable, compliant factories
            in Bangladesh – delivering quality apparel, on time, at competitive
            prices.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Contact Us
            </a>
            <a href="#services" className="btn btn-outline">
              Our Services
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <div className="container">
            <h2>About Us</h2>
            <p>
              24/7 Sourcing BD is a professional garments buying house based in
              Bangladesh, specializing in apparel sourcing, product development,
              merchandising, quality control, and shipment follow-up.
            </p>
            <p>
              We work as a bridge between international buyers and carefully
              selected factories, ensuring that every order meets your quality
              standards, price expectations, and delivery deadlines.
            </p>
          </div>
        </section>

        <section id="products" className="section section-alt">
          <div className="container">
            <h2>Our Products</h2>
            <p>We source and manage production for a wide range of garments:</p>
            <div className="grid">
              <div className="card">
                <h3>Knitted Apparel</h3>
                <ul>
                  <li>T-shirts &amp; Polo shirts</li>
                  <li>Tank tops</li>
                  <li>Hoodies &amp; Sweatshirts</li>
                  <li>Joggers, Shorts, Leggings</li>
                </ul>
              </div>
              <div className="card">
                <h3>Woven Apparel</h3>
                <ul>
                  <li>Shirts &amp; Blouses</li>
                  <li>Dresses &amp; Skirts</li>
                  <li>Trousers &amp; Chinos</li>
                  <li>Jackets &amp; Outerwear</li>
                </ul>
              </div>
              <div className="card">
                <h3>Denim &amp; Kids Wear</h3>
                <ul>
                  <li>Jeans for Men, Women &amp; Kids</li>
                  <li>Denim Jackets &amp; Skirts</li>
                  <li>Kids &amp; Baby sets</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <h2>Our Services</h2>
            <div className="grid">
              <div className="card">
                <h3>Vendor &amp; Factory Sourcing</h3>
                <p>
                  We match your products with suitable, compliant factories
                  based on capacity, expertise, and price level.
                </p>
              </div>
              <div className="card">
                <h3>Product Development &amp; Sampling</h3>
                <p>
                  From tech packs to final approvals, we manage fabric, trims,
                  fit, and construction at every step.
                </p>
              </div>
              <div className="card">
                <h3>Merchandising &amp; Order Follow-up</h3>
                <p>
                  Our team handles daily communication, production planning, and
                  approvals to keep orders on track.
                </p>
              </div>
              <div className="card">
                <h3>Quality Control &amp; Inspection</h3>
                <p>
                  Inline, mid-line, and final inspections to ensure your
                  standards are met before shipment.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="section section-alt">
          <div className="container">
            <h2>Why Choose 24/7 Sourcing BD?</h2>
            <div className="grid grid-2">
              <ul className="list">
                <li>Strong network of knit, woven, and denim factories.</li>
                <li>Competitive prices without compromising quality.</li>
                <li>Transparent, regular communication and reporting.</li>
              </ul>
              <ul className="list">
                <li>Dedicated quality control inspectors in factories.</li>
                <li>Focus on ethical, compliant sourcing.</li>
                <li>Responsive support across time zones.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="compliance" className="section">
          <div className="container">
            <h2>Compliance &amp; Quality</h2>
            <p>
              We work with factories that follow social compliance and maintain
              safe working conditions. Our goal is to build long-term
              partnerships based on trust, transparency, and performance.
            </p>
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container">
            <h2>Contact Us</h2>
            <p>
              <strong>
                24/7 Sourcing BD – Garments Buying House, Bangladesh
              </strong>
            </p>
            <p>
              <strong>Email:</strong> info@24-7sourcingbd.com
            </p>
            <p>
              <strong>Phone / WhatsApp:</strong> +880-1714486218
            </p>
            <p>
              <strong>Address:</strong> House:60,  Lake Drive Road, Sector:07, Uttara, Dhaka, Bangladesh
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} 24/7 Sourcing BD. All rights
          reserved.
        </p>
      </footer>
    </>
  );
}
