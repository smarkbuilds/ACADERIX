import StudentLayout from '../layouts/StudentLayout'
import './Profile.css'

function Profile() {
  return (
    <StudentLayout>

      <div className="profile-page">

        <header className="dashboard-header">

          <div>
            <span className="dashboard-eyebrow">
              YOUR ACCOUNT
            </span>

            <h1>
              Profile
            </h1>

            <p>
              Manage your Acaderix profile and academic preferences.
            </p>
          </div>

          <div className="dashboard-avatar">
            S
          </div>

        </header>


        <section className="profile-card">

          <div className="profile-avatar">
            S
          </div>

          <div className="profile-info">

            <h2>
              Student
            </h2>

            <p>
              student@acaderix.com
            </p>

            <span>
              Student Account
            </span>

          </div>

          <button className="primary-dashboard-button">
            Edit Profile
          </button>

        </section>


        <section className="profile-settings">

          <div className="section-header">

            <div>
              <span className="dashboard-eyebrow">
                ACCOUNT SETTINGS
              </span>

              <h2>
                Preferences
              </h2>
            </div>

          </div>


          <div className="settings-card">

            <div>
              <h3>
                Academic Workspace
              </h3>

              <p>
                Your student workspace is currently active.
              </p>
            </div>

            <span className="status-badge">
              Active
            </span>

          </div>


          <div className="settings-card">

            <div>
              <h3>
                Motivation
              </h3>

              <p>
                Show a motivating message when you open Acaderix.
              </p>
            </div>

            <span className="status-badge">
              Enabled
            </span>

          </div>

        </section>

      </div>

    </StudentLayout>
  )
}

export default Profile  