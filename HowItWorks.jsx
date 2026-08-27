import './HowItWorks.css'

const steps = [
  {
    number: '01',
    title: 'Create your academic space',
    description:
      'Set up your Acaderix workspace and bring your academic journey into one organized place.',
  },
  {
    number: '02',
    title: 'Add subjects & resources',
    description:
      'Create subjects and keep your notes, PDFs, videos and other learning resources organized.',
  },
  {
    number: '03',
    title: 'Learn & understand',
    description:
      'Use your resources and Acaderix intelligence to understand concepts and clear your doubts.',
  },
  {
    number: '04',
    title: 'Revise & track progress',
    description:
      'Return to what you have learned, revise consistently and keep track of your academic progress.',
  },
]

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-heading">
        <span className="section-label">HOW IT WORKS</span>

        <h2>
          From scattered resources to
          <span> smarter learning.</span>
        </h2>

        <p>
          Acaderix turns your everyday academic workflow
          into a simple, connected process.
        </p>
      </div>

      <div className="steps">
        {steps.map((step) => (
          <article className="step" key={step.number}>
            <div className="step-number">
              {step.number}
            </div>

            <div className="step-content">
              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks