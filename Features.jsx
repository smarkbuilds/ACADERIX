import './Features.css'

const features = [
  {
    number: '01',
    title: 'Organize',
    description:
      'Keep your subjects, notes and academic resources structured in one place.',
  },
  {
    number: '02',
    title: 'Understand',
    description:
      'Get intelligent help understanding concepts and working with your academic material.',
  },
  {
    number: '03',
    title: 'Revise',
    description:
      'Revisit what you have learned and build a smarter, more consistent study workflow.',
  },
]

function Features() {
  return (
    <section className="features" id="features">
      <div className="features-heading">
        <span className="section-label">WHY ACADERIX</span>

        <h2>
          Everything you need to
          <span> learn better.</span>
        </h2>

        <p>
          Acaderix brings your academic journey into one
          organized and intelligent workspace.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <span className="feature-number">
              {feature.number}
            </span>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Features