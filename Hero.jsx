import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="hero-badge">
          Your smarter academic workspace
        </span>

        <h1>
          Your Academic Journey,
          <span> Smarter.</span>
        </h1>

        <p>
          Organize your subjects, understand your resources,
          revise what you've learned, and learn better with
          Acaderix.
        </p>

        <div className="hero-actions">
            <button className="hero-primary" onClick={() => {  window.location.hash = 'auth'
  }}
>
  Get Started
</button>

          <button className="hero-secondary">
            Explore Acaderix
          </button>
        </div>

        <p className="hero-tagline">
          organize · understand · revise · learn
        </p>

      </div>
    </section>
  )
}

export default Hero