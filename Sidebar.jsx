import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        ACADERIX
      </div>

      <nav className="sidebar-nav">

        <a href="#dashboard" className="sidebar-link active">
          Dashboard
        </a>

        <a href="#subjects" className="sidebar-link">
          Subjects
        </a>

        <a href="#resources" className="sidebar-link">
          Resources
        </a>

        <a href="#revision" className="sidebar-link">
          Revision
        </a>

      </nav>

      <div className="sidebar-bottom">

        <a href="#profile" className="sidebar-link">
          Profile
        </a>

        <a href="#signout" className="sidebar-link">
          Sign out
        </a>

      </div>

    </aside>
  )
}

export default Sidebar