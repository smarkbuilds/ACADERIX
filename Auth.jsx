import { useState } from 'react'
import './Auth.css'

function Auth() {
  const [role, setRole] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSignIn() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return
    }

    localStorage.setItem('acaderixUserName', name.trim())
    localStorage.setItem('acaderixUserRole', role)

    window.location.hash =
      role === 'student'
        ? 'dashboard'
        : 'teacher'
  }

  if (!role) {
    return (
      <div className="auth-page">

        <div className="auth-card">

          <span className="auth-eyebrow">
            WELCOME TO ACADERIX
          </span>

          <h1>
            Choose your workspace
          </h1>

          <p>
            Tell us how you'll be using Acaderix.
          </p>

          <div className="role-options">

            <button
              className="role-card"
              onClick={() => setRole('student')}
            >
              <div className="role-icon">
                🎓
              </div>

              <div>
                <h2>
                  Student
                </h2>

                <p>
                  Learn, organize resources and track your progress.
                </p>
              </div>

              <span className="role-arrow">
                →
              </span>
            </button>

            <button
              className="role-card"
              onClick={() => setRole('teacher')}
            >
              <div className="role-icon teacher-icon">
                👨‍🏫
              </div>

              <div>
                <h2>
                  Teacher
                </h2>

                <p>
                  Manage subjects, resources and support your students.
                </p>
              </div>

              <span className="role-arrow">
                →
              </span>
            </button>

          </div>

          <a
            className="auth-back"
            href="#"
          >
            ← Back to Acaderix
          </a>

        </div>

      </div>
    )
  }

  return (
    <div className="auth-page">

      <div className="auth-card">

        <span className="auth-eyebrow">
          {role === 'student'
            ? 'STUDENT WORKSPACE'
            : 'TEACHER WORKSPACE'}
        </span>

        <h1>
          Welcome to Acaderix
        </h1>

        <p>
          Sign in to continue to your workspace.
        </p>

        <div className="auth-form">

          <label>
            Your Name

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            Email Address

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Password

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button
            className="auth-submit"
            onClick={handleSignIn}
          >
            Sign In
          </button>

        </div>

        <button
          className="auth-switch"
          onClick={() => setRole(null)}
        >
          ← Choose another workspace
        </button>

      </div>

    </div>
  )
}

export default Auth