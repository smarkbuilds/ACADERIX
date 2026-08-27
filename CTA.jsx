import './CTA.css'

function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <span className="cta-label">START WITH ACADERIX</span>

        <h2>
          Make your academic journey
          <span> smarter.</span>
        </h2>

        <p>
          Bring your subjects, resources, learning and revision
          together in one intelligent academic workspace.
        </p>

        <div className="cta-actions">
          <button className="cta-primary">
            Get Started
          </button>

          <button className="cta-secondary">
            Explore Acaderix
          </button>
        </div>
      </div>
    </section>
  )
}

export default CTA