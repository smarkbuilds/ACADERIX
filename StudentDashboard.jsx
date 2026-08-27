import { useState } from 'react'
import StudentLayout from '../layouts/StudentLayout'
import './StudentDashboard.css'

const motivationalQuotes = [
  "Small progress every day becomes remarkable growth.",
  "Consistency today creates confidence tomorrow.",
  "Don't study to finish. Study to understand.",
  "Your future is built one focused session at a time.",
  "A little progress each day adds up to big results.",
]

const subjects = [
  {
    name: 'Java',
    code: 'CSE301',
    resources: 12,
    progress: 72,
  },
  {
    name: 'React',
    code: 'CSE302',
    resources: 8,
    progress: 58,
  },
  {
    name: 'Statistics',
    code: 'MAT204',
    resources: 10,
    progress: 45,
  },
]

function StudentDashboard() {

  const [quote] = useState(
    motivationalQuotes[
      Math.floor(Math.random() * motivationalQuotes.length)
    ]
  )

  const userName =
    localStorage.getItem('acaderixUserName') || 'Student'

  return (
    <StudentLayout>

      <header className="dashboard-header">

        <div>

          <span className="dashboard-eyebrow">
            STUDENT WORKSPACE
          </span>

          <h1>
            Good morning, {userName} 👋
          </h1>

          <p>
            Keep learning. Keep moving forward.
          </p>

        </div>

        <div className="dashboard-avatar">
          {userName.charAt(0).toUpperCase()}
        </div>

      </header>


      <section className="motivation-card">

        <div className="motivation-icon">
          ✦
        </div>

        <div>

          <span className="motivation-label">
            DAILY MOTIVATION
          </span>

          <p>
            "{quote}"
          </p>

        </div>

      </section>


      <section className="dashboard-stats">

        <div className="stat-card">
          <span>Subjects</span>
          <strong>6</strong>
          <small>Active this semester</small>
        </div>

        <div className="stat-card">
          <span>Resources</span>
          <strong>30</strong>
          <small>Across all subjects</small>
        </div>

        <div className="stat-card">
          <span>Overall Progress</span>
          <strong>68%</strong>
          <small>Keep going</small>
        </div>

      </section>


      <section className="subjects-section">

        <div className="section-header">

          <div>

            <span className="dashboard-eyebrow">
              YOUR ACADEMICS
            </span>

            <h2>
              My Subjects
            </h2>

          </div>

          <button className="primary-dashboard-button">
            + Add Subject
          </button>

        </div>


        <div className="subject-grid">

          {subjects.map((subject) => (

            <article
              className="subject-card"
              key={subject.code}
            >

              <div className="subject-card-top">

                <div className="subject-icon">
                  {subject.name.charAt(0)}
                </div>

                <span className="subject-code">
                  {subject.code}
                </span>

              </div>

              <h3>
                {subject.name}
              </h3>

              <p>
                {subject.resources} resources available
              </p>

              <div className="progress-info">

                <span>
                  Progress
                </span>

                <strong>
                  {subject.progress}%
                </strong>

              </div>

              <div className="progress-track">

                <div
                  className="progress-fill"
                  style={{
                    width: `${subject.progress}%`,
                  }}
                ></div>

              </div>

              <button className="view-subject-button">
                View Subject
              </button>

            </article>

          ))}

        </div>

      </section>


      <section className="recent-section">

        <div className="section-header">

          <div>

            <span className="dashboard-eyebrow">
              RECENT ACTIVITY
            </span>

            <h2>
              Continue Learning
            </h2>

          </div>

        </div>


        <div className="recent-card">

          <div className="recent-icon">
            📄
          </div>

          <div>

            <h3>
              Java OOP Notes
            </h3>

            <p>
              Continue where you left off.
            </p>

          </div>

          <button className="view-resource-button">
            Open
          </button>

        </div>

      </section>

    </StudentLayout>
  )
}

export default StudentDashboard