import { useState } from 'react'
import StudentLayout from '../layouts/StudentLayout'
import './StudentDashboard.css'

const initialSubjects = [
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
  {
    name: 'DBMS',
    code: 'CSE303',
    resources: 7,
    progress: 64,
  },
]

function Subjects() {
  const [subjects, setSubjects] = useState(initialSubjects)

  const [showModal, setShowModal] = useState(false)

  const [subjectName, setSubjectName] = useState('')
  const [subjectCode, setSubjectCode] = useState('')

  function handleCreateSubject() {
    if (!subjectName.trim() || !subjectCode.trim()) {
      return
    }

    const newSubject = {
      name: subjectName,
      code: subjectCode.toUpperCase(),
      resources: 0,
      progress: 0,
    }

    setSubjects([...subjects, newSubject])

    setSubjectName('')
    setSubjectCode('')
    setShowModal(false)
  }

  return (
    <StudentLayout>

      <header className="dashboard-header">

        <div>
          <span className="dashboard-eyebrow">
            YOUR ACADEMICS
          </span>

          <h1>
            My Subjects
          </h1>

          <p>
            Manage and keep track of your academic subjects.
          </p>
        </div>

        <button
          className="primary-dashboard-button"
          onClick={() => setShowModal(true)}
        >
          + Create Subject
        </button>

      </header>


      <section className="subjects-section">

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
                Open Subject
              </button>

            </article>

          ))}

        </div>

      </section>


      {/* CREATE SUBJECT MODAL */}

      {showModal && (

        <div className="modal-overlay">

          <div className="create-subject-modal">

            <div className="modal-header">

              <div>
                <span className="dashboard-eyebrow">
                  YOUR ACADEMICS
                </span>

                <h2>
                  Create New Subject
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>

            </div>


            <div className="modal-form">

              <label>
                Subject Name

                <input
                  type="text"
                  placeholder="e.g. Data Structures"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                />

              </label>


              <label>
                Subject Code

                <input
                  type="text"
                  placeholder="e.g. CSE305"
                  value={subjectCode}
                  onChange={(e) => setSubjectCode(e.target.value)}
                />

              </label>


              <div className="modal-actions">

                <button
                  className="modal-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="modal-create"
                  onClick={handleCreateSubject}
                >
                  Create Subject
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </StudentLayout>
  )
}

export default Subjects