import React, { useState } from 'react';

// Accessible, stateful carousel component — no direct DOM manipulation
export default function Carousel({ images = [], altPrefix = 'Imagen' }) {
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }

  function next() {
    setIndex((i) => (i + 1) % images.length);
  }

  return (
    <section aria-label="Carrusel de imágenes" className="carousel" role="region">
      <div className="carousel-inner">
        {images.map((src, i) => (
          <div
            key={i}
            className={`carousel-item ${i === index ? 'active' : ''}`}
            aria-hidden={i === index ? 'false' : 'true'}
            style={{ display: i === index ? 'block' : 'none' }}
          >
            <img src={src} alt={`${altPrefix} ${i + 1}`} />
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <button onClick={prev} aria-label="Anterior" className="carousel-btn prev">❮</button>
        <button onClick={next} aria-label="Siguiente" className="carousel-btn next">❯</button>
      </div>
    </section>
  );
}
