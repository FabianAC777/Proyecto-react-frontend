import React from 'react';
import Carousel from './Carousel';
import FormsMenu from './FormsMenu';

const sampleImages = [
  'https://loremflickr.com/1200/600/music,studio/all',
  'https://loremflickr.com/800/400/recording,studio/all',
  'https://loremflickr.com/800/400/music,producer/all'
];

export default function LandingReact() {
  return (
    <div>
      <header className="header-landing">
        <nav>
          <h1>SoundLab</h1>
        </nav>
      </header>

      <main>
        <section className="hero" aria-label="Hero">
          <div className="hero-content">
            <h2>Beats Premium para Tu Próximo Hit</h2>
            <p>Acceso a beats profesionales y servicios de estudio.</p>
          </div>
        </section>

        <section aria-labelledby="gallery-heading">
          <h2 id="gallery-heading">Galería del Estudio</h2>
          <Carousel images={sampleImages} altPrefix="Estudio" />
        </section>

        <section aria-labelledby="forms-heading">
          <FormsMenu />
        </section>
      </main>

      <footer className="footer-landing">
        <p>&copy; 2026 SoundLab</p>
      </footer>
    </div>
  );
}
