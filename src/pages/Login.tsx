import { useState } from 'react'
import Card from '../components/common/Card'
import styles from './Login.module.css'

const Login = () => {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // auth logic goes here
    console.log('master password submitted:', password)
  }

  return (
    <div className={styles.page}>
      <Card className={styles.card}>
        <div className={styles.logo}>
          <h1>Silhou</h1>
          <p>Your safe space for every password.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="master-password">Master Password</label>
          <div className={styles.inputWrapper}>
            <input
              id="master-password"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your master password"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setShow((prev) => !prev)}
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? '🙈' : '👁️'}
            </button>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Unlock
          </button>
        </form>
      </Card>
    </div>
  )
}

export default Login
