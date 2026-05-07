import axios from 'axios'
import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
// import { useNavigate } from 'react-router-dom'

/* ─── Password strength logic ────────────────────────────────────────────── */
function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '', color: 'transparent', width: '0%' }
  let score = 0
  const checks = {
    length8:   pw.length >= 8,
    length12:  pw.length >= 12,
    lower:     /[a-z]/.test(pw),
    upper:     /[A-Z]/.test(pw),
    digit:     /\d/.test(pw),
    special:   /[^A-Za-z0-9]/.test(pw),
  }

  if (checks.length8)  score += 1
  if (checks.length12) score += 1
  if (checks.lower)    score += 1
  if (checks.upper)    score += 1
  if (checks.digit)    score += 1
  if (checks.special)  score += 1

  if (score <= 1) return { score, label: 'Very Weak',  color: '#FF3B3B', width: '15%',  checks }
  if (score <= 2) return { score, label: 'Weak',       color: '#FF7A00', width: '32%',  checks }
  if (score <= 3) return { score, label: 'Fair',       color: '#F5C518', width: '52%',  checks }
  if (score <= 4) return { score, label: 'Good',       color: '#6FCF97', width: '72%',  checks }
  if (score <= 5) return { score, label: 'Strong',     color: '#27AE60', width: '88%',  checks }
  return             { score, label: 'Very Strong', color: '#00C9A7', width: '100%', checks }
}

const Signup = () => {
  const [usersname, setUsername] = useState("")
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone]       = useState("")
  const [loading, setLoading]   = useState(false)
  const [success, setSuccess]   = useState("")
  const [error, setError]       = useState("")
  const [showPass, setShowPass] = useState(false)
//  const navigate = useNavigate("")

  const strength = useMemo(() => getPasswordStrength(password), [password])

  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")
    const formdata = new FormData()
    formdata.append("username", usersname)
    formdata.append("email", email)
    formdata.append("password", password)
    formdata.append("phone", phone)
    try {
      const response = await axios.post("https://ryankifaru.alwaysdata.net/api/signup", formdata)
      setSuccess(response.data.message)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        /* ── Reset & base ───────────────────────────────────── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .signup-page {
          display: flex;
          min-height: 100vh;
          font-family: 'Georgia', serif;
          background: #0a0a0a;
        }

        /* ── Brand panel ────────────────────────────────────── */
        .brand-panel {
          position: relative;
          width: 42%;
          background: linear-gradient(160deg, #0d0d0d 0%, #111 60%, #141414 100%);
          border-right: 1px solid #1e1e1e;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .brand-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 60% 60% at 30% 70%, rgba(212,175,55,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .back-btn {
          position: top left;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          margin: 2rem 2rem 0;
          color: #888;
          font-family: 'Courier New', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-decoration: none;
          transition: color 0.2s;
        }
        .back-btn:hover { color: #d4af37; }

        .side-content {
          position: relative;
          z-index: 2;
          margin: auto 0;
          padding: 3rem 3rem 4rem;
        }
        .side-logo {
          display: block;
          line-height: 1;
          margin-bottom: 1.6rem;
        }
        .side-prime {
          display: block;
          font-family: 'Courier New', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.4em;
          color: #d4af37;
          margin-bottom: 0.5rem;
        }
        .side-auto {
          display: block;
          font-family: 'Georgia', serif;
          font-size: 3.4rem;
          font-weight: 700;
          color: #f0ece0;
          letter-spacing: 0.05em;
        }
        .side-tagline {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #666;
          font-size: 0.75rem;
          letter-spacing: 0.18em;
          font-family: 'Courier New', monospace;
          text-transform: uppercase;
        }
        .side-rule {
          width: 40px;
          height: 1px;
          background: #d4af37;
        }
        .side-orb {
          position: absolute;
          bottom: -80px;
          right: -80px;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ── Form panel ─────────────────────────────────────── */
        .signup-form-panel {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 2rem;
          background: #0f0f0f;
        }
        .signup-form-inner {
          width: 100%;
          max-width: 440px;
        }

        /* ── Form header ────────────────────────────────────── */
        .form-header { margin-bottom: 2.2rem; }
        .form-eyebrow {
          display: block;
          font-family: 'Courier New', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: #d4af37;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }
        .form-title {
          font-family: 'Georgia', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #f0ece0;
          letter-spacing: 0.02em;
          margin-bottom: 1rem;
        }
        .form-rule {
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, #d4af37, transparent);
        }

        /* ── Feedback ───────────────────────────────────────── */
        .feedback {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.75rem 1rem;
          border-radius: 4px;
          font-size: 0.82rem;
          margin-bottom: 1.2rem;
          font-family: 'Courier New', monospace;
          letter-spacing: 0.04em;
        }
        .feedback svg { width: 14px; height: 14px; flex-shrink: 0; }
        .feedback-loading { background: rgba(212,175,55,0.08); border: 1px solid rgba(212,175,55,0.2); color: #d4af37; }
        .feedback-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #d4af37;
          animation: pulse 1s ease-in-out infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .feedback-success { background: rgba(39,174,96,0.08); border: 1px solid rgba(39,174,96,0.25); color: #6fcf97; }
        .feedback-error   { background: rgba(255,59,59,0.08);  border: 1px solid rgba(255,59,59,0.25);  color: #ff6b6b; }

        /* ── Fields ─────────────────────────────────────────── */
        .signup-form { display: flex; flex-direction: column; gap: 1.3rem; }
        .field-group { display: flex; flex-direction: column; gap: 0.4rem; }
        .field-label {
          font-family: 'Courier New', monospace;
          font-size: 0.63rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #888;
        }
        .field-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .field-icon {
          position: absolute;
          left: 0.85rem;
          width: 15px;
          height: 15px;
          color: #555;
          pointer-events: none;
          transition: color 0.2s;
        }
        .field-wrap:focus-within .field-icon { color: #d4af37; }
        .field-input {
          width: 100%;
          padding: 0.75rem 2.8rem 0.75rem 2.6rem;
          background: #161616;
          border: 1px solid #252525;
          border-radius: 4px;
          color: #f0ece0;
          font-size: 0.88rem;
          font-family: 'Georgia', serif;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-input::placeholder { color: #444; }
        .field-input:focus {
          border-color: rgba(212,175,55,0.45);
          box-shadow: 0 0 0 3px rgba(212,175,55,0.06);
        }
        .field-toggle {
          position: absolute;
          right: 0.85rem;
          background: none;
          border: none;
          cursor: pointer;
          color: #555;
          padding: 0;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }
        .field-toggle:hover { color: #d4af37; }
        .field-toggle svg { width: 15px; height: 15px; }

        /* ── Password strength ──────────────────────────────── */
        .pw-strength {
          margin-top: 0.55rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          animation: fadeIn 0.25s ease;
        }
        @keyframes fadeIn { from { opacity:0; transform:translateY(-4px) } to { opacity:1; transform:none } }

        .pw-bar-track {
          width: 100%;
          height: 3px;
          background: #1e1e1e;
          border-radius: 99px;
          overflow: hidden;
        }
        .pw-bar-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1), background-color 0.4s ease;
        }

        .pw-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .pw-label {
          font-family: 'Courier New', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          transition: color 0.3s;
        }
        .pw-checks {
          display: flex;
          gap: 0.35rem;
        }
        .pw-check-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          transition: background 0.3s, transform 0.2s;
        }
        .pw-check-dot.active  { transform: scale(1.3); }
        .pw-check-dot.inactive { background: #2a2a2a !important; }

        .pw-hints {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem 0.6rem;
        }
        .pw-hint {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-family: 'Courier New', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          transition: color 0.25s;
        }
        .pw-hint-icon {
          display: inline-flex;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          align-items: center;
          justify-content: center;
          font-size: 0.55rem;
          font-weight: bold;
          transition: background 0.25s, color 0.25s;
          flex-shrink: 0;
        }
        .pw-hint.met     { color: #6fcf97; }
        .pw-hint.met .pw-hint-icon     { background: #6fcf97; color: #0a0a0a; }
        .pw-hint.unmet   { color: #444; }
        .pw-hint.unmet .pw-hint-icon   { background: #222; color: #555; }

        /* ── Submit ─────────────────────────────────────────── */
        .btn-submit {
          margin-top: 0.4rem;
          padding: 0.9rem 1.5rem;
          background: linear-gradient(135deg, #d4af37 0%, #b8940a 100%);
          border: none;
          border-radius: 4px;
          color: #0a0a0a;
          font-family: 'Courier New', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .btn-submit:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(212,175,55,0.25);
        }
        .btn-submit:active:not(:disabled) { transform: translateY(0); }
        .btn-submit:disabled { opacity: 0.4; cursor: not-allowed; }
        .btn-arrow { font-size: 1rem; line-height: 1; }

        .signin-prompt {
          text-align: center;
          font-family: 'Courier New', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: #555;
        }
        .signin-link {
          color: #d4af37;
          text-decoration: none;
          border-bottom: 1px solid rgba(212,175,55,0.3);
          transition: border-color 0.2s;
        }
        .signin-link:hover { border-color: #d4af37; }

        /* ── Responsive ─────────────────────────────────────── */
        @media (max-width: 700px) {
          .brand-panel { display: none; }
          .signup-form-panel { padding: 2rem 1.25rem; }
        }
      `}</style>

      <div className="signup-page">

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
        <div className="signup-form-panel">
          <div className="signup-form-inner">

            <div className="form-header">
              <span className="form-eyebrow">New Member</span>
              <h1 className="form-title">Create Account</h1>
              <div className="form-rule" />
            </div>

            {loading && (
              <div className="feedback feedback-loading">
                <span className="feedback-dot" />
                Please wait…
              </div>
            )}
            {success && (
              <div className="feedback feedback-success">
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {success}
              </div>
            )}
            {error && (
              <div className="feedback feedback-error">
                <svg viewBox="0 0 16 16" fill="none"><path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/></svg>
                {error}
              </div>
            )}

            <form onSubmit={handlesubmit} className="signup-form" noValidate>

              {/* Username */}
              <div className="field-group">
                <label className="field-label" htmlFor="username">Username</label>
                <div className="field-wrap">
                  <svg className="field-icon" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <input id="username" type="text" placeholder="Enter your username"
                    className="field-input" autoComplete="username"
                    onChange={(e) => setUsername(e.target.value)} required />
                </div>
              </div>

              {/* Email */}
              <div className="field-group">
                <label className="field-label" htmlFor="email">Email Address</label>
                <div className="field-wrap">
                  <svg className="field-icon" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <input id="email" type="email" placeholder="Enter your email"
                    className="field-input" autoComplete="email"
                    onChange={(e) => setEmail(e.target.value)} required />
                </div>
              </div>

              {/* Password */}
              <div className="field-group">
                <label className="field-label" htmlFor="password">Password</label>
                <div className="field-wrap">
                  <svg className="field-icon" viewBox="0 0 20 20" fill="none">
                    <rect x="4" y="8" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M7 8V6a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <input id="password"
                    type={showPass ? "text" : "password"}
                    placeholder="Create a password"
                    className="field-input" autoComplete="new-password"
                    onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" className="field-toggle"
                    onClick={() => setShowPass(v => !v)}
                    aria-label={showPass ? "Hide password" : "Show password"}>
                    {showPass
                      ? <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><line x1="3" y1="3" x2="17" y2="17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      : <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/></svg>
                    }
                  </button>
                </div>

                {/* ── Strength indicator ── */}
                {password && (
                  <div className="pw-strength">
                    {/* Bar */}
                    <div className="pw-bar-track">
                      <div className="pw-bar-fill"
                        style={{ width: strength.width, backgroundColor: strength.color }} />
                    </div>

                    {/* Label + dots */}
                    <div className="pw-meta">
                      <span className="pw-label" style={{ color: strength.color }}>
                        {strength.label}
                      </span>
                      <div className="pw-checks">
                        {[
                          strength.checks?.length8,
                          strength.checks?.upper,
                          strength.checks?.digit,
                          strength.checks?.special,
                          strength.checks?.length12,
                        ].map((met, i) => (
                          <div key={i}
                            className={`pw-check-dot ${met ? 'active' : 'inactive'}`}
                            style={{ background: met ? strength.color : undefined }} />
                        ))}
                      </div>
                    </div>

                    {/* Requirement hints */}
                    <div className="pw-hints">
                      {[
                        { key: 'length8',  label: '8+ chars' },
                        { key: 'upper',    label: 'Uppercase' },
                        { key: 'lower',    label: 'Lowercase' },
                        { key: 'digit',    label: 'Number' },
                        { key: 'special',  label: 'Symbol' },
                        { key: 'length12', label: '12+ chars' },
                      ].map(({ key, label }) => {
                        const met = strength.checks?.[key]
                        return (
                          <span key={key} className={`pw-hint ${met ? 'met' : 'unmet'}`}>
                            <span className="pw-hint-icon">{met ? '✓' : '·'}</span>
                            {label}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Phone */}
              <div className="field-group">
                <label className="field-label" htmlFor="phone">Phone Number</label>
                <div className="field-wrap">
                  <svg className="field-icon" viewBox="0 0 20 20" fill="none">
                    <path d="M6 2h8a1 1 0 011 1v14a1 1 0 01-1 1H6a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.4"/>
                    <circle cx="10" cy="15.5" r="0.7" fill="currentColor"/>
                  </svg>
                  <input id="phone" type="tel" placeholder="Enter your phone number"
                    className="field-input" autoComplete="tel"
                    onChange={(e) => setPhone(e.target.value)} required />
                </div>
              </div>

              <button type="submit" className="btn-dark btn-submit"
                disabled={loading || !email || !password}>
                {loading ? 'Signing up…' : <>Sign up <span className="btn-arrow">→</span></>}
              </button>

              <p className="signin-prompt">
                Already have an account?{' '}
                <Link to="/signin" className="signin-link">Sign in</Link>
              </p>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Signup
