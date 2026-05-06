import { useState } from 'react'

const images = [
  { src: '/images/gallery-cafe-interior.webp', caption: 'Our elegant dining room' },
  { src: '/images/gallery-ribeye-steak.webp', caption: 'Signature Ribeye Steak' },
  { src: '/images/gallery-special-event.webp', caption: 'Special events & private dining' },
  { src: '/images/home-cafe-fausse.webp', caption: 'The grand hall at Café Fausse' },
]

function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <main className="page-content">
      <div className="page-header">
        <h1>Gallery</h1>
        <p>A glimpse into the world of Café Fausse</p>
      </div>

      <section className="gallery-grid">
        {images.map((img, i) => (
          <div key={i} className="gallery-item" onClick={() => setLightbox(img)}>
            <img src={img.src} alt={img.caption} />
            <div className="gallery-caption">{img.caption}</div>
          </div>
        ))}
      </section>

      <section className="awards-section">
        <h2>Awards & Recognition</h2>
        <div className="awards-grid">
          <div className="award-card">🏆 Culinary Excellence Award – 2022</div>
          <div className="award-card">🌟 Restaurant of the Year – 2023</div>
          <div className="award-card">🍽️ Best Fine Dining Experience – Foodie Magazine, 2023</div>
        </div>
      </section>

      <section className="reviews-section">
        <h2>What Our Guests Say</h2>
        <div className="reviews-grid">
          <blockquote>"Exceptional ambiance and unforgettable flavors." <cite>– Gourmet Review</cite></blockquote>
          <blockquote>"A must-visit restaurant for food enthusiasts." <cite>– The Daily Bite</cite></blockquote>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.src} alt={lightbox.caption} />
            <p>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </main>
  )
}

export default Gallery