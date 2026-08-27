import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">

        <div className="about-label">
          ABOUT ACADERIX
        </div>

        <h2>
          Your academics shouldn't feel
          <span> scattered.</span>
        </h2>

        <p className="about-intro">
          Notes in one place. PDFs somewhere else.
          Important concepts buried in messages.
          Revision becoming an afterthought.
        </p>

        <p className="about-description">
          Acaderix brings these parts of student life together
          into one organized academic workspace — helping
          students manage their subjects, resources, learning
          and revision from a single place.
        </p>

        <div className="about-highlight">
          <span>Our vision</span>

          <p>
            Make academic organization simple enough to use
            every day and intelligent enough to actually help
            students learn.
          </p>
        </div>

      </div>
    </section>
  )
}

export default About