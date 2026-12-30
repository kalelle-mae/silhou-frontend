import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './auth.css'

const STRENGTH_COLORS = ['#ff4fa8', '#ff9e47', '#ffcf3f', '#c6ff47', '#1fd1a5', '#1fd1a5']
const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very strong']

function getStrength(pwd: string) {
  let s = 0
  if (pwd.length >= 6) s++
  if (pwd.length >= 10) s++
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) s++
  if (/\d/.test(pwd)) s++
  if (/[^a-zA-Z0-9]/.test(pwd)) s++
  return s
}

const Signup = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const strength = getStrength(password)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (username.length < 3 || username.length > 50) return setError('Username must be 3–50 characters')
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return setError('Username: letters, numbers and _ only')
    if (password.length < 6) return setError('Password must be at least 6 characters')
    if (password !== confirm) return setError("Passwords don't match")

    setLoading(true)
    try {
      const result = await register(username, password)
      if (result.success) {
        navigate('/login')
      } else {
        setError(result.message || 'Registration failed')
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth">
      <form onSubmit={handleSubmit}>
        <img src="/logo.png" alt="Silhou" className="auth-logo" />
        <h2>Create your account</h2>

        <label>
          Username
          <input
            required
            minLength={3}
            maxLength={50}
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            required
            type="password"
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {password && (
          <div>
            <div className="strength-bars">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="strength-bar"
                  style={{ background: i < strength ? STRENGTH_COLORS[strength] : '#fff' }}
                />
              ))}
            </div>
            <p className="strength-label">{STRENGTH_LABELS[strength]}</p>
          </div>
        )}

        <label>
          Confirm password
          <input
            required
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </label>

        {confirm && password === confirm && <p className="match-ok">✓ Passwords match</p>}
        {confirm && password !== confirm && <p className="match-err">✗ Passwords don't match</p>}

        {error && <p className="error" role="alert">{error}</p>}

        <button className="main" type="submit" disabled={loading}>
          {loading ? 'Please wait…' : 'Sign up'}
        </button>

        <button type="button" className="switch" onClick={() => navigate('/login')} disabled={loading}>
          Have an account? Log in
        </button>
      </form>
    </div>
  )
}

export default Signup
