import StudentSidebar from '../components/StudentSidebar'
import '../pages/StudentDashboard.css'

function StudentLayout({ children }) {
  return (
    <div className="dashboard">
      <StudentSidebar />
        
      <main className="dashboard-main">
        {children}
      </main>
    </div>
  )
}

export default StudentLayout