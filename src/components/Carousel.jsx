import React, { useState, useEffect, useCallback, useRef } from 'react'

/* ─── Slide data — swap src paths to match your assets ─────── */
const SLIDES = [
  {
    src: "cars/escalade.webp",
    model: "Cadillac Escalade",
    trim: "Sport Platinum",
    tag: "Full-Size Luxury SUV",
    price: "KSh 18,500,000",
  },
  {
    src: "cars/amg e63.webp",
    model: "Mercedes-AMG E 63",
    trim: "S 4MATIC+",
    tag: "Performance Sedan",
    price: "KSh 22,000,000",
  },
  {
    src: "cars/c43.webp",
    model: "Mercedes-AMG C 43",
    trim: "4MATIC Coupé",
    tag: "Sport Coupé",
    price: "KSh 14,800,000",
  },
]

/* ─── CSS ───────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');

  .ae-carousel {
    position: relative;
    width: 100%;
    height: 92vh;
    min-height: 560px;
    max-height: 860px;
    overflow: hidden;
    background: #060608;
    user-select: none;
  }

  /* ── SLIDE TRACK ── */
  .ae-c-track {
    position: absolute;
    inset: 0;
  }

  .ae-c-slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
  }
  .ae-c-slide.active {
    opacity: 1;
    pointer-events: auto;
  }

  .ae-c-slide img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    filter: brightness(0.55) saturate(0.85);
    transform: scale(1.06);
    transition: transform 7s ease;
  }
  .ae-c-slide.active img {
    transform: scale(1.0);
  }

  /* multi-layer overlay */
  .ae-c-overlay {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to right, rgba(6,6,8,0.82) 0%, rgba(6,6,8,0.3) 55%, rgba(6,6,8,0.1) 100%),
      linear-gradient(to top,   rgba(6,6,8,0.75) 0%, transparent 50%);
    pointer-events: none;
  }

  /* diagonal stripe texture */
  .ae-c-texture {
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 3px,
      rgba(0,0,0,0.04) 3px,
      rgba(0,0,0,0.04) 4px
    );
    pointer-events: none;
    z-index: 1;
  }

  /* ── COPY ── */
  .ae-c-copy {
    position: absolute;
    bottom: 0; left: 0;
    width: 55%;
    padding: 0 3rem 4rem;
    z-index: 10;
  }

  .ae-c-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Outfit', sans-serif;
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #c9a84c;
    margin-bottom: 0.9rem;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.5s 0.1s, transform 0.5s 0.1s;
  }
  .ae-c-tag::before {
    content: '';
    display: inline-block;
    width: 28px; height: 1px;
    background: #c9a84c;
  }
  .ae-c-slide.active .ae-c-tag {
    opacity: 1; transform: translateY(0);
  }

  .ae-c-model {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2.8rem, 5.5vw, 5.2rem);
    line-height: 0.92;
    color: #eae6dc;
    letter-spacing: 0.03em;
    margin-bottom: 0.4rem;
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.55s 0.2s, transform 0.55s 0.2s;
  }
  .ae-c-slide.active .ae-c-model {
    opacity: 1; transform: translateY(0);
  }

  .ae-c-trim {
    font-family: 'Outfit', sans-serif;
    font-size: 0.88rem;
    font-weight: 300;
    color: #6a6a78;
    letter-spacing: 0.08em;
    margin-bottom: 1.6rem;
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.5s 0.3s, transform 0.5s 0.3s;
  }
  .ae-c-slide.active .ae-c-trim {
    opacity: 1; transform: translateY(0);
  }

  .ae-c-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.5s 0.4s, transform 0.5s 0.4s;
  }
  .ae-c-slide.active .ae-c-actions {
    opacity: 1; transform: translateY(0);
  }

  .ae-c-price {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.3rem;
    letter-spacing: 0.06em;
    color: #c9a84c;
  }

  .ae-c-btn {
    font-family: 'Outfit', sans-serif;
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #060608;
    background: #c9a84c;
    border: none;
    padding: 0.7rem 1.6rem;
    cursor: pointer;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    transition: background 0.2s, transform 0.15s;
  }
  .ae-c-btn:hover { background: #e8c96a; transform: translateY(-1px); }

  .ae-c-btn-ghost {
    font-family: 'Outfit', sans-serif;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #6a6a78;
    background: transparent;
    border: 1px solid #28282f;
    padding: 0.7rem 1.4rem;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s;
  }
  .ae-c-btn-ghost:hover {
    color: #c9a84c;
    border-color: rgba(201,168,76,0.35);
  }

  /* ── SLIDE NUMBER ── */
  .ae-c-counter {
    position: absolute;
    right: 2.5rem;
    bottom: 4rem;
    z-index: 10;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1rem;
    letter-spacing: 0.1em;
    color: rgba(201,168,76,0.4);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
  }
  .ae-c-counter-cur { color: #c9a84c; font-size: 1.6rem; }
  .ae-c-counter-line { width: 1px; height: 32px; background: rgba(201,168,76,0.2); }

  /* ── PROGRESS DOTS ── */
  .ae-c-dots {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  .ae-c-dot {
    width: 6px; height: 6px;
    background: rgba(201,168,76,0.25);
    cursor: pointer;
    transition: all 0.3s;
    border: none;
    padding: 0;
  }
  .ae-c-dot.active {
    background: #c9a84c;
    width: 28px;
  }

  /* ── PROGRESS BAR ── */
  .ae-c-progress {
    position: absolute;
    bottom: 0; left: 0;
    height: 2px;
    background: rgba(201,168,76,0.12);
    width: 100%;
    z-index: 10;
  }
  .ae-c-progress-fill {
    height: 100%;
    background: #c9a84c;
    transition: width linear;
  }

  /* ── NAV ARROWS ── */
  .ae-c-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 20;
    background: rgba(6,6,8,0.55);
    border: 1px solid rgba(201,168,76,0.2);
    color: #c9a84c;
    width: 48px; height: 48px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    font-size: 1.1rem;
    backdrop-filter: blur(6px);
    transition: background 0.2s, border-color 0.2s, transform 0.2s;
  }
  .ae-c-arrow:hover {
    background: rgba(201,168,76,0.1);
    border-color: rgba(201,168,76,0.5);
    transform: translateY(-50%) scale(1.08);
  }
  .ae-c-arrow.prev { left: 1.5rem; }
  .ae-c-arrow.next { right: 1.5rem; }

  /* ── VERTICAL LABEL ── */
  .ae-c-vert-label {
    position: absolute;
    right: 2.5rem;
    top: 50%;
    transform: translateY(-50%) rotate(90deg);
    transform-origin: center center;
    font-family: 'Outfit', sans-serif;
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: rgba(201,168,76,0.25);
    z-index: 10;
    white-space: nowrap;
  }

  /* ── CORNER ACCENT ── */
  .ae-c-corner-tl {
    position: absolute;
    top: 0; left: 0;
    width: 3px; height: 60px;
    background: #c9a84c;
    z-index: 10;
  }
  .ae-c-corner-tl::after {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 60px; height: 3px;
    background: #c9a84c;
  }

  @media (max-width: 768px) {
    .ae-carousel { height: 75vh; min-height: 440px; }
    .ae-c-copy { width: 90%; padding: 0 1.2rem 3rem; }
    .ae-c-model { font-size: clamp(2rem, 10vw, 3.2rem); }
    .ae-c-counter, .ae-c-vert-label { display: none; }
    .ae-c-arrow { width: 38px; height: 38px; font-size: 0.9rem; }
  }
`

const INTERVAL = 5500 // ms per slide

const Carousel = () => {
  const [current, setCurrent]   = useState(0)
  const [progress, setProgress] = useState(0)
  const timer  = useRef(null)
  const prog   = useRef(null)
  const startT = useRef(Date.now())

  const goTo = useCallback((idx) => {
    setCurrent((idx + SLIDES.length) % SLIDES.length)
    setProgress(0)
    startT.current = Date.now()
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  /* auto-advance */
  useEffect(() => {
    timer.current = setTimeout(next, INTERVAL)
    return () => clearTimeout(timer.current)
  }, [current, next])

  /* progress bar RAF */
  useEffect(() => {
    const tick = () => {
      const elapsed = Date.now() - startT.current
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100))
      prog.current = requestAnimationFrame(tick)
    }
    prog.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(prog.current)
  }, [current])

  /* keyboard */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  return (
    <>
      <style>{css}</style>

      <section className="ae-carousel" aria-label="Featured vehicles">

        {/* corner accent */}
        <div className="ae-c-corner-tl" aria-hidden="true" />

        {/* texture */}
        <div className="ae-c-texture" aria-hidden="true" />

        {/* vertical label */}
        <div className="ae-c-vert-label" aria-hidden="true">AutoElite Premium Fleet</div>

        {/* SLIDES */}
        <div className="ae-c-track">
          {SLIDES.map((slide, i) => (
            <div
              key={i}
              className={`ae-c-slide${i === current ? ' active' : ''}`}
              aria-hidden={i !== current}
            >
              <img
                src={slide.src}
                alt={`${slide.model} ${slide.trim}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="ae-c-overlay" />

              {/* copy */}
              <div className="ae-c-copy">
                <div className="ae-c-tag">{slide.tag}</div>
                <div className="ae-c-model">{slide.model}</div>
                <div className="ae-c-trim">{slide.trim}</div>
                <div className="ae-c-actions">
                  <button className="ae-c-btn">View Vehicle</button>
                  <button className="ae-c-btn-ghost">Book Test Drive</button>
                  <span className="ae-c-price">{slide.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* arrows */}
        <button className="ae-c-arrow prev" onClick={prev} aria-label="Previous slide">&#8592;</button>
        <button className="ae-c-arrow next" onClick={next} aria-label="Next slide">&#8594;</button>

        {/* counter */}
        <div className="ae-c-counter" aria-hidden="true">
          <span className="ae-c-counter-cur">0{current + 1}</span>
          <span className="ae-c-counter-line" />
          <span>0{SLIDES.length}</span>
        </div>

        {/* dots */}
        <div className="ae-c-dots" role="tablist" aria-label="Slide navigation">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`ae-c-dot${i === current ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              role="tab"
              aria-selected={i === current}
            />
          ))}
        </div>

        {/* progress bar */}
        <div className="ae-c-progress" aria-hidden="true">
          <div
            className="ae-c-progress-fill"
            style={{
              width: `${progress}%`,
              transitionDuration: progress === 0 ? '0ms' : '100ms',
            }}
          />
        </div>

      </section>
    </>
  )
}

export default Carousel
