import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function Home() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleNewsletter = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.')
      return
    }
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/newsletter', { email, name })
      setMessage(res.data.message)
      setEmail('')
      setName('')
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <main>
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: "url('/images/home-cafe-fausse.webp')" }}>
        <div className="hero-overlay">
          <h1>Café Fausse</h1>
          <p>An unforgettable fine dining experience in Zurich, Switzerland</p>
          <Link to="/reservations" className="btn-primary">Reserve a Table</Link>
        </div>
      </section>

      {/* Info Strip */}
      <section className="info-strip">
        <div className="info-item">
          <h3>📍 Address</h3>
          <p>Bahnhofstrasse 42, 8001<br />Zurich, Switzerland</p>
        </div>
        <div className="info-item">
          <h3>📞 Phone</h3>
          <p>+41 44 555 42 42</p>
        </div>
        <div className="info-item">
          <h3>🕐 Hours</h3>
          <p>Mon–Sat: 5:00 PM – 11:00 PM<br />Sunday: 5:00 PM – 9:00 PM</p>
        </div>
      </section>

      {/* Awards */}
      <section className="awards-section">
        <h2>Our Recognition</h2>
        <div className="awards-grid">
          <div className="award-card">🏆 Culinary Excellence Award – 2022</div>
          <div className="award-card">🌟 Restaurant of the Year – 2023</div>
          <div className="award-card">🍽️ Best Fine Dining Experience – Foodie Magazine, 2023</div>
        </div>
        <div className="reviews-grid">
          <blockquote>"Exceptional ambiance and unforgettable flavors." <cite>– Gourmet Review</cite></blockquote>
          <blockquote>"A must-visit restaurant for food enthusiasts." <cite>– The Daily Bite</cite></blockquote>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <h2>Stay in Touch</h2>
        <p>Subscribe to our newsletter for exclusive offers and events.</p>
        <form className="newsletter-form" onSubmit={handleNewsletter}>
          <input
            type="text"
            placeholder="Your name (optional)"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your email address *"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
      </section>
    </main>
  )
}

export default Home