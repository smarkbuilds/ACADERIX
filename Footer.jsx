import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h3>ACADERIX</h3>

          <p>
            Organize · Understand · Revise · Learn
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#about">About</a>
          </div>

          <div>
            <h4>Get Started</h4>
            <a href="#top">Student</a>
            <a href="#top">Teacher</a>
            <a href="#top">Sign in</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 Acaderix. All rights reserved.</span>

        <span>
          Built for better learning.
        </span>
      </div>
    </footer>
  )
}

export default Footer