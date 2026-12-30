import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './auth.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = await login(username, password)
      if (result.success) {
        navigate('/locker-wall')
      } else {
        setError(result.message || 'Login failed')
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
        <h2>Open your locker</h2>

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
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <button className="main" type="submit" disabled={loading}>
          {loading ? 'Please wait…' : 'Log in'}
        </button>

        <button type="button" className="switch" onClick={() => navigate('/signup')} disabled={loading}>
          New here? Sign up
        </button>
      </form>
    </div>
  )
}

export default Login
