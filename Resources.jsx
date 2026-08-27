import StudentLayout from '../layouts/StudentLayout'
import './Resources.css'

const resources = [
  {
    title: 'Java OOP Notes',
    type: 'PDF',
    subject: 'Java',
    updated: '2 days ago',
  },
  {
    title: 'Inheritance & Polymorphism',
    type: 'PDF',
    subject: 'Java',
    updated: '3 days ago',
  },
  {
    title: 'React Hooks',
    type: 'Notes',
    subject: 'React',
    updated: '5 days ago',
  },
  {
    title: 'Statistics Lecture',
    type: 'Video',
    subject: 'Statistics',
    updated: '1 day ago',
  },
]

function Resources() {
  return (
    <StudentLayout>

      <div className="resources-page">

        <header className="resources-header">

          <div>
            <span className="dashboard-eyebrow">
              YOUR LEARNING MATERIAL
            </span>

            <h1>
              Resources
            </h1>

            <p>
              Keep your notes, PDFs, videos and other learning
              material organized in one place.
            </p>
          </div>

          <button className="primary-dashboard-button">
            + Upload Resource
          </button>

        </header>


        <div className="resources-toolbar">

          <input
            type="text"
            placeholder="Search resources..."
          />

          <button className="resource-filter">
            All Resources
          </button>

        </div>


        <section className="resource-list">

          {resources.map((resource) => (

            <article
              className="resource-card"
              key={resource.title}
            >

              <div className="resource-icon">
                📄
              </div>

              <div className="resource-info">

                <h3>
                  {resource.title}
                </h3>

                <p>
                  {resource.subject} · Updated {resource.updated}
                </p>

              </div>

              <span className="resource-type">
                {resource.type}
              </span>

              <button className="resource-open-button">
                Open
              </button>

            </article>

          ))}

        </section>

      </div>

    </StudentLayout>
  )
}

export default Resources