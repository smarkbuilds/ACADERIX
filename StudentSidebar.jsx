import './Sidebar.css'

function StudentSidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        ACADERIX
      </div>

      <nav className="sidebar-nav">

        <a
          href="#dashboard"
          className="sidebar-link"
        >
          Dashboard
        </a>

        <a
          href="#subjects"
          className="sidebar-link"
        >
          Subjects
        </a>

        <a
          href="#resources"
          className="sidebar-link"
        >
          Resources
        </a>

        <a
          href="#revision"
          className="sidebar-link"
        >
          Revision
        </a>

      </nav>

      <div className="sidebar-bottom">

        <a
          href="#profile"
          className="sidebar-link"
        >
          Profile
        </a>

        <a
          href="#"
          className="sidebar-link"
        >
          Sign out
        </a>

      </div>

    </aside>
  )
}

export default StudentSidebar