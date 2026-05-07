import axios from 'axios'
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Makepayment = () => {
  const { singleproduct } = useLocation().state || {}
  const navigate = useNavigate()
  const imagepath = "https://ryankifaru.alwaysdata.net/static/images/"

  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading("Processing payment…")
    setSuccess("")
    setError("")

    const formdata = new FormData()
    formdata.append("phone", phone)
    formdata.append("amount", singleproduct.product_cost)

    try {
      const response = await axios.post("https://ryankifaru.alwaysdata.net/api/mpesa_payment", formdata)
      setSuccess(response.data.message)
      setLoading("")
    } catch (err) {
      setError(err.message)
      setLoading("")
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        :root {
          --gold: #c9a84c;
          --gold-light: #e8c96a;
          --bg: #08080b;
          --surface: #0c0c12;
          --surface2: #0f0f16;
          --border: #141420;
          --border2: #1c1c28;
          --text: #ede8de;
          --text-muted: #505068;
          --text-dim: #2a2a3a;
          --success: #4ade80;
          --danger: #e05555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body, #root {
          background: var(--bg) !important;
          font-family: 'DM Sans', sans-serif !important;
          color: var(--text) !important;
        }

        /* NAV */
        .mp-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 40px;
          border-bottom: 1px solid #111118;
          background: rgba(8,8,11,0.92);
          backdrop-filter: blur(14px);
          position: sticky;
          top: 0;
          z-index: 200;
        }
        .mp-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 500;
          letter-spacing: 0.07em;
          color: var(--text);
          cursor: pointer;
        }
        .mp-logo span { color: var(--gold); }

        .mp-back {
          display: flex;
          align-items: center;
          gap: 7px;
          background: transparent;
          border: 1px solid var(--border2);
          color: var(--text-muted);
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all .2s;
        }
        .mp-back:hover { border-color: rgba(201,168,76,0.3); color: var(--gold); }

        /* PAGE */
        .mp-page {
          min-height: 100vh;
          background: var(--bg);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 52px 24px 80px;
        }

        .mp-wrapper {
          width: 100%;
          max-width: 920px;
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 24px;
          align-items: start;
        }

        @media (max-width: 820px) {
          .mp-wrapper { grid-template-columns: 1fr; }
          .mp-nav { padding: 14px 20px; }
        }

        /* LEFT — car details */
        .mp-car-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          animation: mpFadeIn .4s ease both;
        }

        @keyframes mpFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .mp-car-img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
          transition: transform .4s ease;
        }
        .mp-car-card:hover .mp-car-img { transform: scale(1.03); }

        .mp-car-img-wrap {
          overflow: hidden;
          position: relative;
          background: radial-gradient(ellipse at center, #1a1a2820, #0a0a10);
        }

        .mp-car-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          padding: 4px 10px;
          background: rgba(201,168,76,0.12);
          border: 1px solid rgba(201,168,76,0.28);
          border-radius: 5px;
          font-size: 9.5px;
          letter-spacing: 0.14em;
          color: var(--gold);
          text-transform: uppercase;
        }

        .mp-car-body { padding: 24px 26px 28px; }

        .mp-car-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 30px;
          font-weight: 400;
          color: var(--text);
          margin-bottom: 6px;
          line-height: 1.1;
        }

        .mp-car-desc {
          font-size: 13.5px;
          color: var(--text-muted);
          font-weight: 300;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .mp-car-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 20px;
        }

        .mp-price-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .mp-price-label {
          font-size: 11px;
          color: var(--text-dim);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .mp-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 34px;
          color: var(--gold);
          font-weight: 400;
          letter-spacing: -0.01em;
        }
        .mp-price-currency {
          font-size: 15px;
          color: var(--text-muted);
          font-weight: 300;
          margin-right: 3px;
        }

        /* RIGHT — payment form */
        .mp-form-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 30px 28px 32px;
          animation: mpFadeIn .4s ease .08s both;
          position: sticky;
          top: 100px;
        }

        .mp-form-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 26px;
        }

        .mp-mpesa-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #00a550, #00c060);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
          box-shadow: 0 2px 14px rgba(0,165,80,0.3);
        }

        .mp-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 400;
          color: var(--text);
          line-height: 1.1;
        }
        .mp-form-subtitle {
          font-size: 11px;
          color: var(--text-dim);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-top: 2px;
        }

        /* Summary row */
        .mp-summary {
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .mp-summary-label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.04em; }
        .mp-summary-amount {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          color: var(--gold);
        }

        /* Input */
        .mp-field { margin-bottom: 18px; }
        .mp-field label {
          display: block;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .mp-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 10px;
          padding: 12px 16px;
          transition: border-color .2s, box-shadow .2s;
        }
        .mp-input-wrap:focus-within {
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 0 0 3px rgba(201,168,76,0.07);
        }
        .mp-input-flag { font-size: 16px; flex-shrink: 0; }
        .mp-input-prefix {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 300;
          flex-shrink: 0;
          letter-spacing: 0.02em;
        }
        .mp-input-wrap input {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
          flex: 1;
          min-width: 0;
          letter-spacing: 0.04em;
        }
        .mp-input-wrap input::placeholder { color: var(--text-dim); }

        /* Hint */
        .mp-hint {
          font-size: 11px;
          color: var(--text-dim);
          margin-top: 7px;
          letter-spacing: 0.03em;
        }

        /* Status messages */
        .mp-status {
          border-radius: 9px;
          padding: 12px 14px;
          font-size: 13px;
          font-weight: 300;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          animation: mpFadeIn .3s ease;
        }
        .mp-status.loading {
          background: rgba(201,168,76,0.08);
          border: 1px solid rgba(201,168,76,0.2);
          color: var(--gold);
        }
        .mp-status.success {
          background: rgba(74,222,128,0.08);
          border: 1px solid rgba(74,222,128,0.2);
          color: var(--success);
        }
        .mp-status.error {
          background: rgba(224,85,85,0.08);
          border: 1px solid rgba(224,85,85,0.2);
          color: var(--danger);
        }

        /* Submit button */
        .mp-submit {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #00a550, #00c060);
          border: none;
          border-radius: 11px;
          color: #fff;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: opacity .2s, transform .15s;
          box-shadow: 0 4px 18px rgba(0,165,80,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .mp-submit:hover:not(:disabled) { opacity: 0.88; transform: scale(1.01); }
        .mp-submit:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }

        /* Secure note */
        .mp-secure {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 14px;
          font-size: 11px;
          color: var(--text-dim);
          letter-spacing: 0.04em;
        }

        /* Loading spinner */
        @keyframes mpSpin { to { transform: rotate(360deg); } }
        .mp-spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.2);
          border-top-color: #fff;
          border-radius: 50%;
          animation: mpSpin .7s linear infinite;
          flex-shrink: 0;
        }
      `}</style>

      {/* NAV */}
      <nav className="mp-nav">
        <div className="mp-logo" onClick={() => navigate(-2)}>AUTO<span>ELITE</span></div>
        <button className="mp-back" onClick={() => navigate(-1)}>
          ← Back to inventory
        </button>
      </nav>

      <div className="mp-page">
        <div className="mp-wrapper">

          {/* LEFT — car details */}
          <div className="mp-car-card">
            <div className="mp-car-img-wrap">
              <img
                className="mp-car-img"
                src={imagepath + singleproduct?.product_photo}
                alt={singleproduct?.product_name}
              />
              <div className="mp-car-badge">For Sale</div>
            </div>

            <div className="mp-car-body">
              <div className="mp-car-name">{singleproduct?.product_name}</div>
              <p className="mp-car-desc">{singleproduct?.product_description}</p>
              <div className="mp-car-divider" />
              <div className="mp-price-row">
                <span className="mp-price-label">Asking price</span>
                <div className="mp-price">
                  <span className="mp-price-currency">KSh</span>
                  {Number(singleproduct?.product_cost).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — payment form */}
          <div className="mp-form-card">
            <div className="mp-form-header">
              <div className="mp-mpesa-icon">📱</div>
              <div>
                <div className="mp-form-title">Lipa Na M‑Pesa</div>
                <div className="mp-form-subtitle">Secure mobile payment</div>
              </div>
            </div>

            {/* Summary */}
            <div className="mp-summary">
              <span className="mp-summary-label">Amount due</span>
              <span className="mp-summary-amount">
                KSh {Number(singleproduct?.product_cost).toLocaleString()}
              </span>
            </div>

            {/* Status messages */}
            {loading && (
              <div className="mp-status loading">
                <div className="mp-spinner" />
                {loading}
              </div>
            )}
            {success && (
              <div className="mp-status success">
                ✓ &nbsp;{success}
              </div>
            )}
            {error && (
              <div className="mp-status error">
                ⚠ &nbsp;{error}
              </div>
            )}

            <form onSubmit={handlesubmit}>
              <div className="mp-field">
                <label>M-Pesa Phone Number</label>
                <div className="mp-input-wrap">
                  <span className="mp-input-flag">🇰🇪</span>
                  <span className="mp-input-prefix">+254</span>
                  <input
                    type="number"
                    placeholder="7XX XXX XXX"
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="mp-hint">Enter your Safaricom number starting with 254…</div>
              </div>

              <button
                type="submit"
                className="mp-submit"
                disabled={!!loading || !phone}
              >
                {loading
                  ? <><div className="mp-spinner" /> Processing…</>
                  : <>📲 &nbsp;Pay Now</>
                }
              </button>
            </form>

            <div className="mp-secure">
              🔒 &nbsp;Payments secured by Safaricom M-Pesa
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Makepayment
