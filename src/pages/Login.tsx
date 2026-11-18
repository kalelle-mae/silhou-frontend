import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(username, password)
      
      if (result.success) {
        console.log('Login successful')
        navigate('/desktop')
      } else {
        setError(result.message || 'Login failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#2a1a2e]">
      {/* Gradient mesh background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a1a2e] via-[#3d2940] to-[#2a1a2e]"></div>
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-pink-500/10 blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]"></div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-md px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-block">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-pink-400">
              Secure Access Portal
            </div>
          </div>
          <h1 className="mb-3 text-6xl font-light tracking-tight text-white">
            Silhou
          </h1>
          <p className="text-base text-gray-400">
            Your safe space for every password.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-pink-500/20 bg-gradient-to-b from-[#3d2940]/80 to-[#2a1a2e]/80 p-8 shadow-2xl backdrop-blur-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Username Field */}
            <div className="group space-y-3">
              <label htmlFor="username" className="block text-sm font-light uppercase tracking-wider text-gray-300">
                Username
              </label>
              <div className="relative">
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  autoComplete="username"
                  required
                  minLength={3}
                  maxLength={50}
                  pattern="[a-zA-Z0-9_]+"
                  className="w-full rounded-xl border border-pink-500/30 bg-[#2a1a2e]/50 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-pink-500/50 focus:border-pink-500 focus:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                />
                <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-pink-500/0 via-pink-500/50 to-pink-500/0 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-100"></div>
              </div>
            </div>

            {/* Password Field */}
            <div className="group space-y-3">
              <label htmlFor="password" className="block text-sm font-light uppercase tracking-wider text-gray-300">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-pink-500/30 bg-[#2a1a2e]/50 px-5 py-4 pr-14 text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-pink-500/50 focus:border-pink-500 focus:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition-colors hover:bg-pink-500/10 hover:text-pink-400"
                  onClick={() => setShow((prev) => !prev)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
                <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-pink-500/0 via-pink-500/50 to-pink-500/0 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-100"></div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="animate-shake rounded-xl border border-red-400/30 bg-red-500/10 p-4">
                <p className="text-center text-sm text-red-300">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 px-6 py-4 font-medium text-white shadow-lg shadow-pink-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-pink-500/50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 text-base tracking-wide">
                {loading ? (
                  <>
                    <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-600 to-pink-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </button>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-pink-500/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-[#3d2940]/80 px-4 text-gray-400">
                  New to Silhou?
                </span>
              </div>
            </div>

            {/* Sign Up Link */}
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="group w-full rounded-xl border border-pink-500/30 bg-transparent px-6 py-4 font-medium text-pink-400 transition-all duration-300 hover:border-pink-500/50 hover:bg-pink-500/5"
            >
              <span className="flex items-center justify-center gap-2">
                Create Account
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs uppercase tracking-wider text-gray-500">
            Protected by end-to-end encryption
          </p>
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}

export default Login
