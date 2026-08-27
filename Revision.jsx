import StudentLayout from '../layouts/StudentLayout'
import '../pages/StudentDashboard.css'

const revisionItems = [
  {
    subject: 'Java',
    topic: 'OOP Concepts',
    progress: 72,
    due: 'Today',
  },
  {
    subject: 'React',
    topic: 'React Hooks',
    progress: 58,
    due: 'Tomorrow',
  },
  {
    subject: 'Statistics',
    topic: 'Probability',
    progress: 45,
    due: 'In 2 days',
  },
]

function Revision() {
  return (
    <StudentLayout>

      <div>

        <header className="dashboard-header">

          <div>
            <span className="dashboard-eyebrow">
              SMART REVISION
            </span>

            <h1>
              Revision
            </h1>

            <p>
              Revisit what you've learned and keep your
              academic progress moving.
            </p>
          </div>

          <div className="dashboard-avatar">
            S
          </div>

        </header>


        {/* Revision summary */}

        <section className="dashboard-stats">

          <div className="stat-card">
            <span>
              Topics to Revise
            </span>

            <strong>
              8
            </strong>

            <small>
              Keep your momentum
            </small>
          </div>


          <div className="stat-card">
            <span>
              Revised This Week
            </span>

            <strong>
              12
            </strong>

            <small>
              Great consistency
            </small>
          </div>


          <div className="stat-card">
            <span>
              Revision Streak
            </span>

            <strong>
              5 🔥
            </strong>

            <small>
              Keep it going
            </small>
          </div>

        </section>


        {/* Revision list */}

        <section className="subjects-section">

          <div className="section-header">

            <div>
              <span className="dashboard-eyebrow">
                YOUR REVISION PLAN
              </span>

              <h2>
                Topics to Revisit
              </h2>
            </div>

          </div>


          <div className="subject-grid">

            {revisionItems.map((item) => (

              <article
                className="subject-card"
                key={item.topic}
              >

                <div className="subject-card-top">

                  <div className="subject-icon">
                    {item.subject.charAt(0)}
                  </div>

                  <span className="subject-code">
                    {item.due}
                  </span>

                </div>


                <h3>
                  {item.topic}
                </h3>


                <p>
                  {item.subject} · Revision recommended
                </p>


                <div className="progress-info">

                  <span>
                    Learning progress
                  </span>

                  <strong>
                    {item.progress}%
                  </strong>

                </div>


                <div className="progress-track">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${item.progress}%`,
                    }}
                  ></div>

                </div>


                <button className="view-subject-button">
                  Start Revision
                </button>

              </article>

            ))}

          </div>

        </section>


        {/* Motivation */}

        <section className="recent-section">

          <div className="recent-card">

            <div className="recent-icon">
              ✦
            </div>

            <div>

              <h3>
                Consistency beats cramming.
              </h3>

              <p>
                A little revision every day makes
                difficult concepts easier to remember.
              </p>

            </div>

          </div>

        </section>

      </div>

    </StudentLayout>
  )
}

export default Revision 