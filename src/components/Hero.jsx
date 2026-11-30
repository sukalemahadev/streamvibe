
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-label">#1 FEATURED SHOW</p>

        <h1>Stranger Things</h1>

        <p className="hero-info">
          Sci-Fi | 2016 | ⭐ 8.7/10
        </p>

        <p className="hero-description">
          When a young boy disappears, a small town
          uncovers a mystery involving secret experiments,
          supernatural forces and one strange little girl.
        </p>

        <button className="watch-button">
          ▶ Watch Now
        </button>
      </div>

      <div className="hero-video">
        <video controls>
          <source src="/sample.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>
      </div>
    </section>
  );
}

export default Hero;
