function AboutUs() {
  return (
    <main className="page-content">
      <div className="page-header">
        <h1>About Us</h1>
        <p>Our story, our passion, our people</p>
      </div>

      <section className="about-section">
        <div className="about-text">
          <h2>About Café Fausse</h2>
          <p>Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez, Café Fausse brings traditional Italian flavors and modern culinary innovation to the hearth of Zurich. Our mission is to provide an unforgettable dining experience that reflects both quality and creativity.</p>
          <p>Every dish on our menu is crafted using locally sourced, seasonal ingredients, prepared with techniques that honor tradition while embracing contemporary gastronomy. We believe that exceptional food is only part of the experience — our warm, elegant atmosphere and attentive service complete the picture.</p>
        </div>
        <div className="about-image">
          <img src="/images/gallery-cafe-interior.webp" alt="Café Fausse interior" />
        </div>
      </section>

      <section className="founders-section">
        <h2>Meet the Founders</h2>
        <div className="founders-grid">
          <div className="founder-card">
            <div className="founder-avatar">AR</div>
            <h3>Chef Antonio Rossi</h3>
            <p>A native of Florence, Italy, Chef Antonio trained at some of Europe's most prestigious culinary institutions before bringing his vision of refined Italian cuisine to Zurich, Switzerland. His philosophy centers on simplicity, quality, and respect for ingredients.</p>
          </div>
          <div className="founder-card">
            <div className="founder-avatar">ML</div>
            <h3>Maria Lopez</h3>
            <p>With over 20 years of experience in hospitality management, Maria ensures that every guest at Café Fausse feels genuinely welcomed. Her dedication to exceptional service has been instrumental in earning the restaurant its award-winning reputation.</p>
          </div>
        </div>
      </section>

      <section className="commitment-section">
        <h2>Our Commitment</h2>
        <div className="commitment-grid">
          <div className="commitment-card">
            <h3>🌿 Locally Sourced</h3>
            <p>We partner with local farms and producers to bring the freshest seasonal ingredients to your plate.</p>
          </div>
          <div className="commitment-card">
            <h3>🍷 Curated Wine List</h3>
            <p>Our sommelier selects wines that perfectly complement each dish on our menu.</p>
          </div>
          <div className="commitment-card">
            <h3>✨ Unforgettable Service</h3>
            <p>Every detail of your visit is thoughtfully considered to create a truly memorable evening.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutUs