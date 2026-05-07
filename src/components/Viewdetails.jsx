import axios from 'axios'
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/* ─── Inline styles injected once ───────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Syne:wght@400;500;600;700&display=swap');

  :root {
    --gold: #c9a84c;
    --gold-light: #e8c96a;
    --gold-dim: rgba(201,168,76,0.18);
    --gold-line: rgba(201,168,76,0.25);
    --ink: #060608;
    --s1: #0d0d10;
    --s2: #121216;
    --s3: #18181d;
    --s4: #202026;
    --s5: #28282f;
    --text: #eae6dc;
    --muted: #6a6a78;
    --dim: #343440;
    --green: #00a550;
    --green-glow: rgba(0,165,80,0.22);
    --red-col: #d94040;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .vd-root {
    background: var(--ink);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    min-height: 100vh;
  }

  /* ── NAV ── */
  .vd-nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 3rem; height: 68px;
    background: rgba(6,6,8,0.9);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(201,168,76,0.1);
    position: sticky; top: 0; z-index: 300;
  }
  .vd-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.35rem; font-weight: 700;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--text); cursor: pointer;
  }
  .vd-logo em { color: var(--gold); font-style: normal; }

  .vd-nav-right { display: flex; align-items: center; gap: 1rem; }

  .vd-back {
    display: flex; align-items: center; gap: 6px;
    background: transparent;
    border: 1px solid var(--s5);
    color: var(--muted);
    padding: 0.5rem 1.1rem;
    font-family: 'Syne', sans-serif;
    font-size: 0.7rem; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .vd-back:hover { border-color: var(--gold-line); color: var(--gold); }

  /* ── HERO ── */
  .vd-hero {
    position: relative;
    height: 60vh; min-height: 380px;
    overflow: hidden;
    background: var(--s1);
  }
  .vd-hero img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    filter: brightness(0.72) saturate(0.9);
    transition: transform 0.8s ease, filter 0.5s ease;
  }
  .vd-hero:hover img {
    transform: scale(1.03);
    filter: brightness(0.82) saturate(1);
  }

  /* hero overlays */
  .vd-hero-fade {
    position: absolute; inset: 0;
    background: linear-gradient(to bottom,
      rgba(6,6,8,0.15) 0%,
      rgba(6,6,8,0.1) 40%,
      rgba(6,6,8,0.92) 100%);
    pointer-events: none;
  }

  /* gold corner accent */
  .vd-hero-corner {
    position: absolute; top: 0; left: 0;
    width: 3px; height: 80px;
    background: var(--gold);
  }
  .vd-hero-corner::after {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 80px; height: 3px;
    background: var(--gold);
  }

  .vd-hero-badge {
    position: absolute; top: 1.5rem; right: 1.8rem;
    font-size: 0.62rem; font-weight: 600;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--gold);
    border: 1px solid var(--gold-line);
    background: rgba(6,6,8,0.7);
    padding: 0.3rem 0.8rem;
    backdrop-filter: blur(6px);
  }

  .vd-hero-name {
    position: absolute; bottom: 2rem; left: 3rem; right: 3rem;
  }
  .vd-hero-eyebrow {
    font-size: 0.62rem; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 0.4rem;
  }
  .vd-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 400; color: var(--text);
    line-height: 1.1;
    text-shadow: 0 2px 20px rgba(0,0,0,0.8);
  }

  /* ── BODY ── */
  .vd-body {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 0;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 3rem 5rem;
    align-items: start;
  }
  @media (max-width: 900px) {
    .vd-body { grid-template-columns: 1fr; padding: 0 1.2rem 4rem; }
    .vd-nav { padding: 0 1.2rem; }
    .vd-hero-name { left: 1.2rem; right: 1.2rem; }
    .vd-sidebar { position: static !important; }
  }

  /* ── LEFT CONTENT ── */
  .vd-content { padding: 2.8rem 3rem 2.8rem 0; }

  /* price strip */
  .vd-price-strip {
    display: flex; align-items: baseline;
    gap: 1rem; margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--s4);
  }
  .vd-price-tag {
    font-family: 'Playfair Display', serif;
    font-size: 2.8rem; color: var(--gold);
    font-weight: 400; letter-spacing: -0.01em;
  }
  .vd-price-cur { font-size: 1rem; color: var(--muted); font-weight: 400; }

  /* quick specs grid */
  .vd-specs-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--s3);
    border: 1px solid var(--s3);
    margin-bottom: 2.5rem;
  }
  .vd-spec-cell {
    background: var(--s2);
    padding: 1.1rem 1.2rem;
  }
  .vd-spec-label {
    font-size: 0.58rem; font-weight: 600;
    letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--dim); margin-bottom: 0.35rem;
  }
  .vd-spec-val {
    font-size: 0.92rem; font-weight: 600; color: var(--text);
    letter-spacing: 0.02em;
  }
  .vd-spec-val.gold { color: var(--gold); }

  /* description */
  .vd-desc-label {
    font-size: 0.62rem; font-weight: 600;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 0.8rem;
  }
  .vd-desc {
    font-size: 0.92rem; color: var(--muted);
    line-height: 1.9; font-weight: 400;
    margin-bottom: 2.5rem;
  }

  /* feature tags */
  .vd-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2.5rem; }
  .vd-tag {
    font-size: 0.65rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--muted); background: var(--s3);
    border: 1px solid var(--s4);
    padding: 0.3rem 0.75rem;
  }
  .vd-tag.gold {
    color: var(--gold);
    border-color: var(--gold-line);
    background: rgba(201,168,76,0.05);
  }

  /* external link */
  .vd-ext {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-size: 0.72rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--muted); text-decoration: none;
    border: 1px solid var(--s4);
    padding: 0.65rem 1.2rem;
    transition: all 0.2s;
  }
  .vd-ext:hover { color: var(--gold); border-color: var(--gold-line); }

  /* ── SIDEBAR ── */
  .vd-sidebar {
    position: sticky; top: 88px;
    padding: 2.8rem 0 2.8rem 2.5rem;
  }

  .vd-pay-card {
    background: var(--s1);
    border: 1px solid var(--s3);
    padding: 2rem;
    position: relative;
    overflow: hidden;
  }
  /* gold top-accent line on payment card */
  .vd-pay-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), transparent);
  }

  .vd-pay-header {
    display: flex; align-items: center; gap: 0.9rem;
    margin-bottom: 1.5rem;
  }
  .vd-mpesa-badge {
    width: 44px; height: 44px;
    background: var(--green);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0;
    box-shadow: 0 0 20px var(--green-glow);
  }
  .vd-pay-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem; color: var(--text); line-height: 1.1;
  }
  .vd-pay-sub {
    font-size: 0.62rem; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--muted); margin-top: 2px;
  }

  /* summary box */
  .vd-pay-summary {
    background: var(--s2);
    border: 1px solid var(--s4);
    padding: 1rem 1.2rem;
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 1.5rem;
  }
  .vd-pay-sum-label {
    font-size: 0.65rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--muted);
  }
  .vd-pay-sum-amount {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem; color: var(--gold);
  }

  /* status messages */
  .vd-status {
    padding: 0.7rem 1rem;
    font-size: 0.78rem; font-weight: 400;
    display: flex; align-items: center; gap: 0.6rem;
    margin-bottom: 1rem;
    animation: fadeUp 0.3s ease;
  }
  .vd-status.loading { background: rgba(201,168,76,0.07); border-left: 2px solid var(--gold); color: var(--gold); }
  .vd-status.success { background: rgba(0,165,80,0.08); border-left: 2px solid var(--green); color: #5de89a; }
  .vd-status.error   { background: rgba(217,64,64,0.08); border-left: 2px solid var(--red-col); color: #e87474; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

  /* field */
  .vd-field { margin-bottom: 1.2rem; }
  .vd-label {
    display: block;
    font-size: 0.62rem; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--dim); margin-bottom: 0.55rem;
  }
  .vd-input-row {
    display: flex; align-items: center; gap: 0.7rem;
    background: var(--s2); border: 1px solid var(--s4);
    padding: 0.9rem 1rem;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .vd-input-row:focus-within {
    border-color: rgba(201,168,76,0.35);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.06);
  }
  .vd-prefix { font-size: 0.8rem; color: var(--muted); flex-shrink: 0; }
  .vd-input-row input {
    background: transparent; border: none; outline: none;
    color: var(--text);
    font-family: 'Syne', sans-serif;
    font-size: 0.88rem; flex: 1;
    letter-spacing: 0.04em;
  }
  .vd-input-row input::placeholder { color: var(--dim); }
  .vd-hint {
    font-size: 0.62rem; color: var(--dim);
    letter-spacing: 0.04em; margin-top: 0.45rem;
  }

  /* buttons */
  .vd-btn-mpesa {
    width: 100%;
    padding: 0.95rem;
    background: var(--green);
    border: none;
    color: #fff;
    font-family: 'Syne', sans-serif;
    font-size: 0.75rem; font-weight: 600;
    letter-spacing: 0.16em; text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 4px 20px var(--green-glow);
    display: flex; align-items: center; justify-content: center; gap: 0.6rem;
    margin-bottom: 0.75rem;
    transition: opacity 0.2s, transform 0.15s;
  }
  .vd-btn-mpesa:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
  .vd-btn-mpesa:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }

  .vd-btn-gold {
    width: 100%; padding: 0.9rem;
    background: var(--gold);
    border: none;
    color: var(--ink);
    font-family: 'Syne', sans-serif;
    font-size: 0.75rem; font-weight: 600;
    letter-spacing: 0.16em; text-transform: uppercase;
    cursor: pointer;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    transition: background 0.2s, transform 0.15s;
    margin-bottom: 1.2rem;
  }
  .vd-btn-gold:hover { background: var(--gold-light); transform: translateY(-1px); }

  /* divider */
  .vd-pay-divider {
    height: 1px; background: var(--s4);
    margin: 1.2rem 0;
    position: relative;
  }
  .vd-pay-divider::before {
    content: 'OR';
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    background: var(--s1);
    padding: 0 0.6rem;
    font-size: 0.58rem; font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--dim);
  }

  .vd-secure {
    display: flex; align-items: center; justify-content: center;
    gap: 0.4rem; font-size: 0.62rem;
    color: var(--dim); letter-spacing: 0.06em;
    margin-top: 0.5rem;
  }

  /* spinner */
  @keyframes spin { to { transform: rotate(360deg); } }
  .vd-spinner {
    width: 13px; height: 13px;
    border: 2px solid rgba(255,255,255,0.2);
    border-top-color: #fff; border-radius: 50%;
    animation: spin 0.7s linear infinite; flex-shrink: 0;
  }
`;

/* ─── Component ─────────────────────────────────────────────── */
const Viewdetails = () => {
  const { singleproduct } = useLocation().state || {}
  const navigate = useNavigate()
  const imagepath = "https://ryankifaru.alwaysdata.net/static/images/"

  const [phone, setPhone]     = useState("")
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError]     = useState("")

  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading("Processing payment…")
    setSuccess(""); setError("")
    const fd = new FormData()
    fd.append("phone", phone)
    fd.append("amount", singleproduct.product_cost)
    try {
      const { data } = await axios.post("http://ryankifaru.alwaysdata.net/api/mpesa_payment", fd)
      setSuccess(data.message)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading("")
    }
  }

  const price = Number(singleproduct?.product_cost).toLocaleString()

  /* quick specs (use real fields when available) */
  const specs = [
    { label: "Asking Price", val: `KSh ${price}`, cls: "gold" },
    { label: "Condition",    val: "Verified Used" },
    { label: "Location",     val: "Nairobi, KE" },
    { label: "Payment",      val: "M-Pesa / Cash" },
    { label: "Warranty",     val: "2-Year Cover" },
    { label: "Delivery",     val: "Same Day" },
  ]

  const tags = ["Verified Seller", "Financing Available", "Test Drive", "Full History", "Low Mileage", "Clean Title"]

  return (
    <>
      <style>{css}</style>
      <div className="vd-root">

        {/* NAV */}
        <nav className="vd-nav">
          <div className="vd-logo" onClick={() => navigate(-2)}>AUTO<em>ELITE</em></div>
          <div className="vd-nav-right">
            <button className="vd-back" onClick={() => navigate(-1)}>← Inventory</button>
          </div>
        </nav>

        {/* HERO */}
        <div className="vd-hero">
          <img
            src={imagepath + singleproduct?.product_photo}
            alt={singleproduct?.product_name}
          />
          <div className="vd-hero-fade" />
          <div className="vd-hero-corner" />
          <div className="vd-hero-badge">Features &amp; Specs</div>
          <div className="vd-hero-name">
            <div className="vd-hero-eyebrow">Premium Listing</div>
            <div className="vd-hero-title">{singleproduct?.product_name}</div>
          </div>
        </div>

        {/* BODY */}
        <div className="vd-body">

          {/* LEFT */}
          <div className="vd-content">

            {/* Price */}
            <div className="vd-price-strip">
              <span className="vd-price-cur">KSh&nbsp;</span>
              <span className="vd-price-tag">{price}</span>
            </div>

            {/* Specs grid */}
            <div className="vd-specs-grid">
              {specs.map(s => (
                <div className="vd-spec-cell" key={s.label}>
                  <div className="vd-spec-label">{s.label}</div>
                  <div className={`vd-spec-val ${s.cls || ""}`}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="vd-desc-label">About This Vehicle</div>
            <p className="vd-desc">
              {singleproduct?.product_description || "Full specification details available on request. This vehicle has been thoroughly inspected and meets AutoElite's premium certification standards."}
            </p>

            {/* Tags */}
            <div className="vd-tags">
              {tags.map((t, i) => (
                <span className={`vd-tag ${i < 2 ? "gold" : ""}`} key={t}>{t}</span>
              ))}
            </div>

            {/* External */}
            <a
              className="vd-ext"
              href="https://www.cars.com/"
              target="_blank" rel="noopener noreferrer"
            >
              ↗ &nbsp;More details on Cars.com
            </a>
          </div>

          {/* SIDEBAR */}
          <div className="vd-sidebar">
            <div className="vd-pay-card">

              <div className="vd-pay-header">
                <div className="vd-mpesa-badge">📱</div>
                <div>
                  <div className="vd-pay-title">Lipa Na M‑Pesa</div>
                  <div className="vd-pay-sub">Secure mobile payment</div>
                </div>
              </div>

              <div className="vd-pay-summary">
                <span className="vd-pay-sum-label">Amount due</span>
                <span className="vd-pay-sum-amount">KSh {price}</span>
              </div>

              {loading && <div className="vd-status loading"><div className="vd-spinner" />{loading}</div>}
              {success && <div className="vd-status success">✓ &nbsp;{success}</div>}
              {error   && <div className="vd-status error">⚠ &nbsp;{error}</div>}

              <form onSubmit={handlesubmit}>
                <div className="vd-field">
                  <label className="vd-label">M-Pesa Number</label>
                  <div className="vd-input-row">
                    <span>🇰🇪</span>
                    <span className="vd-prefix">+254</span>
                    <input
                      type="number"
                      placeholder="7XX XXX XXX"
                      onChange={e => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="vd-hint">Safaricom number — STK push sent automatically</div>
                </div>

                <button
                  type="submit"
                  className="vd-btn-mpesa"
                  disabled={!!loading || !phone}
                >
                  {loading
                    ? <><div className="vd-spinner" />Processing…</>
                    : <>📲 &nbsp;Pay Now via M-Pesa</>}
                </button>
              </form>

              <div className="vd-pay-divider" />

              <button
                className="vd-btn-gold"
                onClick={() => navigate("/makepayment", { state: { singleproduct } })}
              >
                Full Purchase Page →
              </button>

              <div className="vd-secure">🔒 &nbsp;Secured by Safaricom M-Pesa</div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Viewdetails
