import axios from 'axios'
import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Carousel from './Carousel'
import Footer from './Footer'
import { FaSearch, FaHeart, FaRegHeart, FaChevronDown } from "react-icons/fa"
import { HiMenuAlt3, HiX } from "react-icons/hi"
import { RiCarLine, RiSpeedUpLine, RiShieldCheckLine } from "react-icons/ri"

/* ─── CSS injected once ─────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');

  :root {
    --gold: #c9a84c;
    --gold-light: #e8c96a;
    --gold-dim: #7a5f25;
    --dark: #080808;
    --dark-2: #111111;
    --dark-3: #1a1a1a;
    --dark-4: #242424;
    --dark-5: #2e2e2e;
    --text: #f0ece4;
    --text-muted: #888580;
    --text-dim: #555250;
    --red: #c0392b;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body, .ae-page {
    background: var(--dark);
    color: var(--text);
    font-family: 'Outfit', sans-serif;
    min-height: 100vh;
  }

  /* ── NAV ── */
  .ae-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 3rem;
    height: 72px;
    background: rgba(8,8,8,0.85);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(201,168,76,0.12);
    transition: background 0.3s;
  }

  .ae-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.9rem;
    letter-spacing: 0.12em;
    color: var(--text);
    text-decoration: none;
  }
  .ae-logo span {
    color: var(--gold);
  }

  .ae-logo-mark {
    display: inline-block;
    width: 6px;
    height: 6px;
    background: var(--gold);
    border-radius: 50%;
    margin-bottom: 2px;
    margin-right: 2px;
    vertical-align: middle;
  }

  .ae-nav-links {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .ae-nav-links a {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
    text-decoration: none;
    position: relative;
    transition: color 0.25s;
  }
  .ae-nav-links a::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0; right: 0;
    height: 1px;
    background: var(--gold);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  .ae-nav-links a:hover {
    color: var(--gold);
  }
  .ae-nav-links a:hover::after {
    transform: scaleX(1);
  }

  .ae-nav-btn {
    font-family: 'Outfit', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--dark);
    background: var(--gold);
    border: none;
    padding: 0.6rem 1.5rem;
    cursor: pointer;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    transition: background 0.25s, transform 0.15s;
  }
  .ae-nav-btn:hover {
    background: var(--gold-light);
    transform: translateY(-1px);
  }

  /* ── HERO STRIP (below carousel) ── */
  .ae-hero-strip {
    margin-top: 72px;
    position: relative;
  }

  /* ── STATS BAR ── */
  .ae-stats-bar {
    display: flex;
    align-items: stretch;
    border-top: 1px solid rgba(201,168,76,0.12);
    border-bottom: 1px solid rgba(201,168,76,0.12);
    background: var(--dark-2);
  }
  .ae-stat {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.4rem 2rem;
    border-right: 1px solid rgba(201,168,76,0.1);
  }
  .ae-stat:last-child { border-right: none; }
  .ae-stat-icon {
    font-size: 1.6rem;
    color: var(--gold);
    flex-shrink: 0;
  }
  .ae-stat-label {
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 2px;
  }
  .ae-stat-value {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.4rem;
    letter-spacing: 0.06em;
    color: var(--text);
  }

  /* ── SECTION ── */
  .ae-section {
    padding: 3.5rem 3rem 1.5rem;
    max-width: 1600px;
    margin: 0 auto;
  }

  .ae-section-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.5rem;
    margin-bottom: 2.5rem;
  }

  .ae-section-eyebrow {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.4rem;
  }

  .ae-section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 3.2rem;
    letter-spacing: 0.05em;
    color: var(--text);
    line-height: 1;
  }

  .ae-section-sub {
    font-size: 0.82rem;
    color: var(--text-muted);
    margin-top: 0.4rem;
    letter-spacing: 0.04em;
  }

  /* ── SEARCH ── */
  .ae-search {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    background: var(--dark-3);
    border: 1px solid rgba(201,168,76,0.2);
    padding: 0.7rem 1.2rem;
    min-width: 280px;
    transition: border-color 0.25s;
  }
  .ae-search:focus-within {
    border-color: var(--gold);
  }
  .ae-search svg {
    color: var(--gold);
    font-size: 0.9rem;
    flex-shrink: 0;
  }
  .ae-search input {
    background: none;
    border: none;
    outline: none;
    color: var(--text);
    font-family: 'Outfit', sans-serif;
    font-size: 0.85rem;
    width: 100%;
  }
  .ae-search input::placeholder {
    color: var(--text-dim);
  }

  /* ── DIVIDER ── */
  .ae-divider {
    height: 1px;
    margin: 0 3rem;
    background: linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent);
  }

  /* ── GRID ── */
  .ae-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5px;
    padding: 1.5px;
    max-width: 1600px;
    margin: 2rem auto 0;
    background: rgba(201,168,76,0.08);
  }

  /* ── CARD ── */
  .ae-card {
    background: var(--dark-2);
    overflow: hidden;
    position: relative;
    animation: cardReveal 0.5s ease both;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
    cursor: default;
  }
  .ae-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.4s;
    pointer-events: none;
    z-index: 1;
  }
  .ae-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.25);
    z-index: 2;
  }
  .ae-card:hover::before { opacity: 1; }

  @keyframes cardReveal {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── CARD IMAGE ── */
  .ae-card-img-wrap {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16/10;
    background: var(--dark-3);
  }

  .ae-card-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.7s ease, filter 0.4s ease;
    filter: saturate(0.85) brightness(0.9);
  }
  .ae-card:hover .ae-card-img-wrap img {
    transform: scale(1.05);
    filter: saturate(1) brightness(1);
  }

  /* gradient overlay on image */
  .ae-card-img-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 55%);
    pointer-events: none;
  }

  /* ── FAV BTN ── */
  .ae-fav-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 5;
    background: rgba(8,8,8,0.7);
    border: 1px solid rgba(255,255,255,0.1);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.25s, border-color 0.25s, transform 0.2s;
    font-size: 0.85rem;
    color: var(--text-muted);
    backdrop-filter: blur(6px);
  }
  .ae-fav-btn:hover {
    background: rgba(192,57,43,0.2);
    border-color: #c0392b;
    color: #c0392b;
    transform: scale(1.12);
  }
  .ae-fav-btn.active {
    background: rgba(192,57,43,0.15);
    border-color: #c0392b;
  }

  /* ── CARD NUMBER BADGE ── */
  .ae-card-num {
    position: absolute;
    bottom: 0.8rem;
    left: 1rem;
    z-index: 5;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    color: rgba(201,168,76,0.5);
  }

  /* ── CARD BODY ── */
  .ae-card-body {
    padding: 1.2rem 1.4rem 1.4rem;
    position: relative;
  }

  .ae-car-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.5rem;
    letter-spacing: 0.06em;
    color: var(--text);
    margin-bottom: 0.3rem;
    line-height: 1.1;
  }

  .ae-car-price {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--gold);
    letter-spacing: 0.04em;
    margin-bottom: 1.1rem;
  }
  .ae-car-price-placeholder {
    height: 1.3rem;
    margin-bottom: 1.1rem;
  }

  /* ── CARD META PILLS ── */
  .ae-meta-row {
    display: flex;
    gap: 0.4rem;
    margin-bottom: 1.1rem;
    flex-wrap: wrap;
  }
  .ae-meta-pill {
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-muted);
    background: var(--dark-4);
    border: 1px solid var(--dark-5);
    padding: 0.25rem 0.6rem;
  }

  /* ── CARD ACTIONS ── */
  .ae-card-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  .ae-btn-primary {
    font-family: 'Outfit', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    background: var(--gold);
    color: var(--dark);
    border: none;
    padding: 0.7rem 0.5rem;
    cursor: pointer;
    clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
    transition: background 0.2s, transform 0.15s;
    white-space: nowrap;
  }
  .ae-btn-primary:hover {
    background: var(--gold-light);
    transform: translateY(-1px);
  }

  .ae-btn-secondary {
    font-family: 'Outfit', sans-serif;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    background: transparent;
    color: var(--text-muted);
    border: 1px solid var(--dark-5);
    padding: 0.7rem 0.5rem;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s, transform 0.15s;
    white-space: nowrap;
  }
  .ae-btn-secondary:hover {
    color: var(--gold);
    border-color: rgba(201,168,76,0.4);
    transform: translateY(-1px);
  }

  /* ── STATES ── */
  .ae-loading {
    text-align: center;
    padding: 5rem;
    color: var(--text-muted);
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .ae-loading::before {
    content: '';
    display: block;
    width: 2px;
    height: 40px;
    background: var(--gold);
    margin: 0 auto 1.5rem;
    animation: loadPulse 1s ease-in-out infinite alternate;
  }
  @keyframes loadPulse {
    from { opacity: 0.2; transform: scaleY(0.5); }
    to   { opacity: 1;   transform: scaleY(1.2); }
  }

  .ae-error {
    margin: 2rem 3rem;
    padding: 1rem 1.5rem;
    background: rgba(192,57,43,0.1);
    border-left: 2px solid var(--red);
    color: #e87c73;
    font-size: 0.85rem;
  }

  .ae-empty {
    grid-column: 1/-1;
    text-align: center;
    padding: 6rem 2rem;
    color: var(--text-dim);
  }
  .ae-empty-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: 0.4;
  }
  .ae-empty p {
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── MOBILE NAV ── */
  .ae-mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    color: var(--text);
    font-size: 1.4rem;
    cursor: pointer;
  }

  /* ── FOOTER SPACER ── */
  .ae-footer-top {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(201,168,76,0.1);
  }

  @media (max-width: 900px) {
    .ae-nav { padding: 0 1.5rem; }
    .ae-nav-links { display: none; }
    .ae-mobile-menu-btn { display: flex; }
    .ae-section { padding: 2.5rem 1.5rem 1.5rem; }
    .ae-divider { margin: 0 1.5rem; }
    .ae-stats-bar { display: none; }
    .ae-section-title { font-size: 2.4rem; }
    .ae-grid { grid-template-columns: 1fr; gap: 1px; }
    .ae-section-header { flex-direction: column; align-items: flex-start; }
    .ae-search { min-width: unset; width: 100%; }
  }
`;

/* ─── Component ─────────────────────────────────────────────── */
const Getproduct = () => {
  const navigate = useNavigate()
  const styleInjected = useRef(false)

  const [loading, setLoading]   = useState(true)
  const [products, setProducts] = useState([])
  const [error, setError]       = useState("")
  const [search, setSearch]     = useState("")
  const [favorites, setFavorites] = useState([])

  /* inject CSS once */
  useEffect(() => {
    if (styleInjected.current) return
    styleInjected.current = true
    const tag = document.createElement('style')
    tag.textContent = styles
    document.head.appendChild(tag)
  }, [])

  const getproducts = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get("http://ryankifaru.alwaysdata.net/api/getproducts")
      setProducts(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { getproducts() }, [])

  const imagepath = "http://ryankifaru.alwaysdata.net/static/images/"

  const filter_products = products.filter(p =>
    p.product_name.toLowerCase().includes(search.toLowerCase())
  )

  const toggleFav = (id) =>
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])

  return (
    <div className="ae-page">

      {/* ── NAV ── */}
      <nav className="ae-nav">
        <div className="ae-logo">
          <span className="ae-logo-mark" />AUTO<span>ELITE</span>
        </div>

        <div className="ae-nav-links">
          <Link to="/">Home</Link>
          <Link to="/addproduct">Add Vehicle</Link>
          <Link to="/aboutus">About</Link>
          <Link to="/Contactus">Contact</Link>
          <Link to="/Financing">Financing</Link>
        </div>

        <button className="ae-nav-btn" onClick={() => navigate("/Signup")}>
          Create Account
        </button>
      </nav>

      {/* ── CAROUSEL ── */}
      <div className="ae-hero-strip">
        <Carousel />
      </div>

      {/* ── STATS BAR ── */}
      <div className="ae-stats-bar">
        <div className="ae-stat">
          <RiCarLine className="ae-stat-icon" />
          <div>
            <div className="ae-stat-label">Inventory</div>
            <div className="ae-stat-value">{products.length}+ Vehicles</div>
          </div>
        </div>
        <div className="ae-stat">
          <RiSpeedUpLine className="ae-stat-icon" />
          <div>
            <div className="ae-stat-label">Delivery</div>
            <div className="ae-stat-value">Nairobi Same-Day</div>
          </div>
        </div>
        <div className="ae-stat">
          <RiShieldCheckLine className="ae-stat-icon" />
          <div>
            <div className="ae-stat-label">Warranty</div>
            <div className="ae-stat-value">2-Year Cover</div>
          </div>
        </div>
      </div>

      {/* ── INVENTORY HEADER ── */}
      <div className="ae-section">
        <div className="ae-section-header">
          <div>
            <div className="ae-section-eyebrow">Premium Inventory</div>
            <div className="ae-section-title">Available Cars&nbsp;🏎️</div>
            <div className="ae-section-sub">
              {loading
                ? "Fetching inventory…"
                : `${filter_products.length} vehicle${filter_products.length !== 1 ? "s" : ""} in stock`}
            </div>
          </div>
          <div className="ae-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search model or trim…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        {error && <div className="ae-error">⚠ {error}</div>}
      </div>

      <div className="ae-divider" />

      {/* ── GRID ── */}
      <div className="ae-grid">
        {loading ? (
          <div className="ae-loading" style={{ gridColumn: '1/-1' }}>Loading vehicles</div>
        ) : filter_products.length === 0 ? (
          <div className="ae-empty">
            <div className="ae-empty-icon">🔍</div>
            <p>No vehicles match your search</p>
          </div>
        ) : (
          filter_products.map((p, idx) => (
            <div
              className="ae-card"
              key={p.id || idx}
              style={{ animationDelay: `${idx * 0.055}s` }}
            >
              {/* Image */}
              <div className="ae-card-img-wrap">
                <img src={imagepath + p.product_photo} alt={p.product_name} loading="lazy" />
                <button
                  className={`ae-fav-btn ${favorites.includes(p.id) ? "active" : ""}`}
                  onClick={() => toggleFav(p.id)}
                  title="Save to wishlist"
                >
                  {favorites.includes(p.id)
                    ? <FaHeart style={{ color: "#e05555" }} />
                    : <FaRegHeart />}
                </button>
                <div className="ae-card-num">#{String(idx + 1).padStart(2, "0")}</div>
              </div>

              {/* Body */}
              <div className="ae-card-body">
                <div className="ae-car-name">{p.product_name}</div>

                {p.product_price
                  ? <div className="ae-car-price">KSh {Number(p.product_price).toLocaleString()}</div>
                  : <div className="ae-car-price-placeholder" />}

                <div className="ae-meta-row">
                  <span className="ae-meta-pill">Verified</span>
                  <span className="ae-meta-pill">In Stock</span>
                </div>

                <div className="ae-card-actions">
                  <button
                    className="ae-btn-primary"
                    onClick={() => navigate("/makepayment", { state: { singleproduct: p } })}
                  >
                    Purchase Now
                  </button>
                  <button
                    className="ae-btn-secondary"
                    onClick={() => navigate("/Viewdetails", { state: { singleproduct: p } })}
                  >
                    View Specs
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── FOOTER ── */}
      <div className="ae-footer-top">
        <Footer />
      </div>
    </div>
  )
}

export default Getproduct
