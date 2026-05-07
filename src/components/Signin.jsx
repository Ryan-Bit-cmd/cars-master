import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [success, setSuccess]   = useState('')
  const [error, setError]       = useState('')
  const [capsLock, setCapsLock] = useState(false)

  const handleCapsLock = (e) => {
    setCapsLock(e.getModifierState('CapsLock'))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const response = await axios.post(
        'https://ryankifaru.alwaysdata.net/api/signin',
        { email, password }
      )
      setSuccess(response.data.message || 'Welcome back! Redirecting...')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
       `}</style>

      <div className="login-container">

        {/* Brand panel */}
        <div className="brand-panel">
          <Link to="/" className="back-btn">← BACK</Link>
          <div className="side-content">
            <div className="side-logo">
              <span className="side-prime">AUTO</span>
              <span className="side-auto">ELITE</span>
            </div>
            <div className="side-tagline">
              <div className="side-rule" />
              <p>Precision. Performance. Prestige.</p>
            </div>
            <div className="side-orb" />
          </div>
        </div>

        {/* Form panel */}
        <div className="login-card">
          <div className="login-card-inner">

            <p className="login-eyebrow">Welcome Back</p>
            <h1>Sign In</h1>
            <div className="login-title-divider" />

            {loading && (
              <div className="feedback text-warning">
                <span className="feedback-dot" /> Authenticating…
              </div>
            )}
            {success && (
              <div className="feedback text-success">
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {success}
              </div>
            )}
            {error && (
              <div className="feedback text-danger">
                <svg viewBox="0 0 16 16" fill="none"><path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/></svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="field-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrap">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.6"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="field-group">
                <label className="form-label">Password</label>
                <div className="input-wrap">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.6"
                    strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                  <input
                    type={showPw ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyUp={handleCapsLock}
                    onKeyDown={handleCapsLock}
                    required
                  />
                  <button
                    type="button"
                    className="input-icon-right"
                    onClick={() => setShowPw(!showPw)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.8"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.8"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>

                {/* Caps Lock warning */}
                {capsLock && !showPw && (
                  <div className="caps-warn">
                    <span className="caps-icon">⇪</span>
                    CAPS LOCK IS ON — this may affect your password
                  </div>
                )}
              </div>


              {/* Submit */}
              <button
                type="submit"
                className="btn-submit"
                disabled={loading || !email || !password}
              >
                {loading ? 'Signing In…' : <>Sign In <span className="btn-arrow">→</span></>}
              </button>

            </form>

            <p className="login-footer">
              Don't have an account? <Link to="/signup">Create one</Link>
            </p>

          </div>
        </div>
      </div>
    </>
  )
}

export default Signin
