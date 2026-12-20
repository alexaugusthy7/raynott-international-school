
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LockKeyhole, GraduationCap } from 'lucide-react'

function PortalLogin() {
  const location = useLocation()
  const portal = location.pathname.includes('parent')
    ? 'Parent'
    : location.pathname.includes('student')
      ? 'Student'
      : 'Staff'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`${portal} portal login is not connected yet.`)
  }

  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-icon">
          <GraduationCap size={30} />
        </div>

        <h1>{portal} Login</h1>
        <p>Raynott International School</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            <LockKeyhole size={16} /> Login
          </button>
        </form>
      </div>
    </section>
  )
}

export default PortalLogin
