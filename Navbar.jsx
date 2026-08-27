import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span>ACADERIX</span>
      </div>

      <div className="navbar-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#about">About</a>
      </div>
    <button
         className="navbar-button"
         onClick={() => {
        window.location.hash = 'auth'
        }}
        >
        Get Started
    </button>
    </nav>
  )
}

export default Navbar