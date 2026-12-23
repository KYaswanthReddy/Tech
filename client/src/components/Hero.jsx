export default function Hero({ onOpenComposer }) {
  return (
    <section id="top" className="hero container">
      <div className="hero-eyebrow mono">MERN Stack · Personal Tech Feed</div>
      <h1>
        Shipping notes &amp; <span className="hero-gradient">tech updates.</span>
      </h1>
      <p className="hero-copy">
        A fast, minimal homepage by K Yaswanth Reddy for sharing releases, architecture
        notes, AI workflows, cloud experiments, and open-source discoveries.
      </p>
      <div className="hero-actions">
        <button type="button" className="btn btn-primary" onClick={onOpenComposer}>
          Publish New Update
        </button>
        <a href="#feed" className="btn">
          Browse Feed ↓
        </a>
      </div>
    </section>
  );
}
