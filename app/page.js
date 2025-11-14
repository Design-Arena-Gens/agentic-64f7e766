const flacIcons = [
  { id: 1, className: 'icon-one', label: 'FLAC' },
  { id: 2, className: 'icon-two', label: '24-bit' },
  { id: 3, className: 'icon-three', label: 'Lossless' },
  { id: 4, className: 'icon-four', label: 'Hi-Res' },
  { id: 5, className: 'icon-five', label: 'FLAC' },
  { id: 6, className: 'icon-six', label: 'Studio' },
];

const soundwaveLayers = [
  { id: 1, className: 'wave wave-one' },
  { id: 2, className: 'wave wave-two' },
  { id: 3, className: 'wave wave-three' },
];

const particles = Array.from({ length: 18 }).map((_, index) => index + 1);

export default function Home() {
  return (
    <main className="page">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="glow" aria-hidden="true" />
        <div className="listener" aria-hidden="true">
          <div className="listener__torso" />
          <div className="listener__head">
            <div className="listener__face" />
            <div className="listener__highlight" />
          </div>
          <div className="listener__headband" />
          <div className="listener__earcup earcup-left" />
          <div className="listener__earcup earcup-right" />
        </div>

        {soundwaveLayers.map((wave) => (
          <div key={wave.id} className={wave.className} aria-hidden="true" />
        ))}

        {flacIcons.map((icon) => (
          <div key={icon.id} className={`audio-icon ${icon.className}`} aria-hidden="true">
            <span>{icon.label}</span>
          </div>
        ))}

        {particles.map((particle) => (
          <div key={particle} className={`particle particle-${particle}`} aria-hidden="true" />
        ))}

        <div className="copy">
          <h1 id="hero-heading">Pure Audio Clarity</h1>
          <p>
            Slip into a sanctuary of sound. High-end studio headphones, pristine FLAC masters, and a
            warm analog embrace that wraps every note around you in cinematic detail.
          </p>
          <div className="cta-group">
            <a className="cta-primary" href="#experience">
              Begin Listening
            </a>
            <a className="cta-secondary" href="#catalogue">
              Explore Library
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="experience">
        <div className="experience__card">
          <h2>Engineered for Fidelity</h2>
          <p>
            Every waveform is preserved with lossless precision, ensuring the mix you hear is the mix
            the artist intended. Spatial staging and micro-detail come alive in true high resolution.
          </p>
        </div>
        <div className="experience__card">
          <h2>Immersive Wavefield</h2>
          <p>
            Custom acoustic modeling sculpts soundwaves that orbit you in three dimensions. Feel the
            swell of the orchestra and the decay of every ambient texture.
          </p>
        </div>
        <div className="experience__card">
          <h2>Crafted for Long Sessions</h2>
          <p>
            Lightweight magnesium frames, plush memory foam, and breathable microfibre keep you locked
            into marathon listening sessions without fatigue.
          </p>
        </div>
      </section>

      <section id="catalogue" className="catalogue">
        <h2>Curated Lossless Library</h2>
        <div className="catalogue__grid">
          <article>
            <h3>Cinematic Scores</h3>
            <p>Wide, immersive arrangements captured in 24-bit depth for thunderous dynamics.</p>
          </article>
          <article>
            <h3>Jazz Sessions</h3>
            <p>Intimate club takes, preserved with tactile realism and stage-worthy separation.</p>
          </article>
          <article>
            <h3>Ambient Soundscapes</h3>
            <p>Textural journeys designed for focus, with low-noise floors and endless decay.</p>
          </article>
          <article>
            <h3>Studio Masters</h3>
            <p>Handpicked audiophile releases approved by mastering engineers for purity.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
