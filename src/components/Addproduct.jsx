import React, { useState, useRef } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Addproduct = () => {
  const navigate = useNavigate()

  const [product_name, setProductName] = useState("")
  const [product_Description, setProductDescription] = useState("")
  const [product_cost, setProductCost] = useState("")
  const [product_photo, setProductPhoto] = useState(null)
  const [preview, setPreview] = useState(null)

  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const fileRef = useRef(null)

  const handlePhoto = (file) => {
    if (!file) return
    setProductPhoto(file)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) handlePhoto(file)
  }

  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading("Uploading product…")
    setSuccess("")
    setError("")

    const formdata = new FormData()
    formdata.append("product_name", product_name)
    formdata.append("product_description", product_Description)
    formdata.append("product_cost", product_cost)
    formdata.append("product_photo", product_photo)

    try {
      const response = await axios.post("https://ryankifaru.alwaysdata.net/api/add_product", formdata)
      setSuccess(response.data.message)
      setLoading("")
    } catch (err) {
      setError(err.message)
      setLoading("")
    }
  }

  const isReady = product_name && product_Description && product_cost && product_photo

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
          --success-col: #4ade80;
          --danger-col: #e05555;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body, #root {
          background: var(--bg) !important;
          font-family: 'DM Sans', sans-serif !important;
          color: var(--text) !important;
        }

        /* NAV */
        .ap-nav {
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 40px;
          border-bottom: 1px solid #111118;
          background: rgba(8,8,11,0.92);
          backdrop-filter: blur(14px);
          position: sticky; top: 0; z-index: 200;
        }
        .ap-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px; font-weight: 500;
          letter-spacing: 0.07em; color: var(--text); cursor: pointer;
        }
        .ap-logo span { color: var(--gold); }
        .ap-back {
          display: flex; align-items: center; gap: 7px;
          background: transparent; border: 1px solid var(--border2);
          color: var(--text-muted); border-radius: 8px;
          padding: 8px 16px; font-size: 12px;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          transition: all .2s;
        }
        .ap-back:hover { border-color: rgba(201,168,76,0.3); color: var(--gold); }

        /* PAGE */
        .ap-page {
          min-height: 100vh; background: var(--bg);
          padding: 52px 24px 80px;
          display: flex; align-items: flex-start; justify-content: center;
        }

        .ap-wrapper {
          width: 100%;
          max-width: 960px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          align-items: start;
        }
        @media (max-width: 780px) {
          .ap-wrapper { grid-template-columns: 1fr; }
          .ap-nav { padding: 14px 20px; }
          .ap-page { padding: 36px 16px 60px; }
        }

        /* CARD */
        .ap-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 30px 28px 32px;
          animation: apIn .4s ease both;
        }
        .ap-card:nth-child(2) { animation-delay: .07s; }

        @keyframes apIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .ap-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px; font-weight: 400;
          color: var(--text); margin-bottom: 6px;
          display: flex; align-items: center; gap: 10px;
        }
        .ap-card-sub {
          font-size: 11px; color: var(--text-dim);
          letter-spacing: 0.08em; text-transform: uppercase;
          margin-bottom: 26px;
        }

        /* FIELD */
        .ap-field { margin-bottom: 18px; }
        .ap-field label {
          display: block; font-size: 11px;
          color: var(--text-muted); letter-spacing: 0.08em;
          text-transform: uppercase; margin-bottom: 8px;
        }
        .ap-input {
          width: 100%;
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 10px; padding: 12px 16px;
          color: var(--text); font-size: 14px;
          font-family: 'DM Sans', sans-serif; font-weight: 300;
          outline: none; transition: border-color .2s, box-shadow .2s;
        }
        .ap-input:focus {
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 0 0 3px rgba(201,168,76,0.07);
        }
        .ap-input::placeholder { color: var(--text-dim); }

        .ap-textarea {
          width: 100%; resize: vertical; min-height: 110px;
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 10px; padding: 12px 16px;
          color: var(--text); font-size: 14px;
          font-family: 'DM Sans', sans-serif; font-weight: 300;
          outline: none; transition: border-color .2s, box-shadow .2s;
          line-height: 1.7;
        }
        .ap-textarea:focus {
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 0 0 3px rgba(201,168,76,0.07);
        }
        .ap-textarea::placeholder { color: var(--text-dim); }

        /* price wrap */
        .ap-price-wrap {
          display: flex; align-items: center; gap: 0;
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 10px; overflow: hidden;
          transition: border-color .2s, box-shadow .2s;
        }
        .ap-price-wrap:focus-within {
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 0 0 3px rgba(201,168,76,0.07);
        }
        .ap-price-prefix {
          padding: 12px 14px;
          background: var(--border);
          font-size: 12px; color: var(--text-muted);
          letter-spacing: 0.05em; border-right: 1px solid var(--border2);
          flex-shrink: 0;
        }
        .ap-price-input {
          flex: 1; background: transparent; border: none; outline: none;
          padding: 12px 14px;
          color: var(--text); font-size: 14px;
          font-family: 'DM Sans', sans-serif; font-weight: 300;
        }
        .ap-price-input::placeholder { color: var(--text-dim); }

        /* FILE DROP ZONE */
        .ap-dropzone {
          border: 1.5px dashed var(--border2);
          border-radius: 14px; padding: 28px 20px;
          text-align: center; cursor: pointer;
          transition: border-color .2s, background .2s;
          background: var(--surface2);
          position: relative;
        }
        .ap-dropzone:hover, .ap-dropzone.drag-over {
          border-color: rgba(201,168,76,0.4);
          background: rgba(201,168,76,0.04);
        }
        .ap-dropzone input[type="file"] {
          position: absolute; inset: 0;
          opacity: 0; cursor: pointer; width: 100%; height: 100%;
        }
        .ap-drop-icon { font-size: 30px; margin-bottom: 8px; opacity: 0.5; }
        .ap-drop-text {
          font-size: 13px; color: var(--text-muted); font-weight: 300;
          line-height: 1.6;
        }
        .ap-drop-text span { color: var(--gold); }
        .ap-drop-hint { font-size: 11px; color: var(--text-dim); margin-top: 5px; }

        /* PREVIEW */
        .ap-preview {
          border-radius: 14px; overflow: hidden;
          border: 1px solid var(--border2);
          position: relative; background: #0a0a10;
        }
        .ap-preview img {
          width: 100%; height: 220px;
          object-fit: cover; display: block;
        }
        .ap-preview-label {
          position: absolute; bottom: 10px; left: 10px;
          padding: 3px 9px;
          background: rgba(8,8,11,0.75); backdrop-filter: blur(6px);
          border: 1px solid var(--border2);
          border-radius: 5px; font-size: 10px;
          color: var(--text-muted); letter-spacing: 0.08em;
        }
        .ap-preview-change {
          position: absolute; top: 10px; right: 10px;
          padding: 5px 10px;
          background: rgba(8,8,11,0.75); backdrop-filter: blur(6px);
          border: 1px solid var(--border2);
          border-radius: 6px; font-size: 11px;
          color: var(--text-muted); cursor: pointer; letter-spacing: 0.05em;
          transition: all .2s;
        }
        .ap-preview-change:hover { border-color: rgba(201,168,76,0.3); color: var(--gold); }

        /* STATUS */
        .ap-status {
          border-radius: 9px; padding: 11px 14px;
          font-size: 13px; font-weight: 300;
          margin-bottom: 18px;
          display: flex; align-items: center; gap: 8px;
          animation: apIn .3s ease;
        }
        .ap-status.loading {
          background: rgba(201,168,76,0.08);
          border: 1px solid rgba(201,168,76,0.2);
          color: var(--gold);
        }
        .ap-status.success {
          background: rgba(74,222,128,0.08);
          border: 1px solid rgba(74,222,128,0.2);
          color: var(--success-col);
        }
        .ap-status.error {
          background: rgba(224,85,85,0.08);
          border: 1px solid rgba(224,85,85,0.2);
          color: var(--danger-col);
        }

        /* DIVIDER */
        .ap-divider { height: 1px; background: var(--border); margin: 22px 0; }

        /* SUBMIT */
        .ap-submit {
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          border: none; border-radius: 11px;
          color: var(--bg); font-size: 13.5px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          transition: opacity .2s, transform .15s;
          box-shadow: 0 4px 18px rgba(201,168,76,0.28);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .ap-submit:hover:not(:disabled) { opacity: 0.88; transform: scale(1.01); }
        .ap-submit:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }

        @keyframes apSpin { to { transform: rotate(360deg); } }
        .ap-spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(8,8,11,0.25);
          border-top-color: var(--bg);
          border-radius: 50%;
          animation: apSpin .7s linear infinite; flex-shrink: 0;
        }

        /* PROGRESS DOTS */
        .ap-progress {
          display: flex; gap: 6px; margin-bottom: 22px;
        }
        .ap-prog-item {
          flex: 1; height: 3px; border-radius: 2px;
          background: var(--border2);
          transition: background .3s;
        }
        .ap-prog-item.filled { background: var(--gold); }
      `}</style>

      {/* NAV */}
      <nav className="ap-nav">
        <div className="ap-logo" onClick={() => navigate(-1)}> AUTO<span>ELITE</span></div>
        <button className="ap-back" onClick={() => navigate(-1)}>← Back</button>
      </nav>

      <div className="ap-page">
        <div className="ap-wrapper">

          {/* LEFT — product details form */}
          <div className="ap-card">
            <div className="ap-card-title">🏪 Add Product</div>
            <div className="ap-card-sub">Fill in the vehicle details below</div>

            {/* Progress indicator */}
            <div className="ap-progress">
              {[product_name, product_Description, product_cost, product_photo].map((val, i) => (
                <div key={i} className={`ap-prog-item ${val ? "filled" : ""}`} />
              ))}
            </div>

            {loading && <div className="ap-status loading"><div className="ap-spinner" />{loading}</div>}
            {success && <div className="ap-status success">✓ &nbsp;{success}</div>}
            {error   && <div className="ap-status error">⚠ &nbsp;{error}</div>}

            <form onSubmit={handlesubmit}>
              <div className="ap-field">
                <label>Vehicle Name</label>
                <input
                  className="ap-input"
                  type="text"
                  placeholder="e.g. Cadillac Escalade 2025"
                  onChange={(e) => setProductName(e.target.value)}
                />
              </div>

              <div className="ap-field">
                <label>Description</label>
                <textarea
                  className="ap-textarea"
                  placeholder="Describe the vehicle — features, condition, mileage…"
                  onChange={(e) => setProductDescription(e.target.value)}
                />
              </div>

              <div className="ap-field">
                <label>Asking Price</label>
                <div className="ap-price-wrap">
                  <span className="ap-price-prefix">KSh</span>
                  <input
                    className="ap-price-input"
                    type="number"
                    placeholder="0"
                    onChange={(e) => setProductCost(e.target.value)}
                  />
                </div>
              </div>

              <div className="ap-divider" />

              <button
                type="submit"
                className="ap-submit"
                disabled={!!loading || !isReady}
              >
                {loading
                  ? <><div className="ap-spinner" /> Uploading…</>
                  : <>🚗 &nbsp;List Vehicle</>
                }
              </button>
            </form>
          </div>

          {/* RIGHT — image upload */}
          <div className="ap-card">
            <div className="ap-card-title">📷 Vehicle Photo</div>
            <div className="ap-card-sub">Upload a clear photo of the vehicle</div>

            {preview ? (
              <div className="ap-preview">
                <img src={preview} alt="Preview" />
                <div className="ap-preview-label">Preview</div>
                <button
                  className="ap-preview-change"
                  type="button"
                  onClick={() => { setPreview(null); setProductPhoto(null); }}
                >
                  Change
                </button>
              </div>
            ) : (
              <div
                className="ap-dropzone"
                onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add("drag-over"); }}
                onDragLeave={(e) => e.currentTarget.classList.remove("drag-over")}
                onDrop={(e) => { e.currentTarget.classList.remove("drag-over"); handleDrop(e); }}
                onClick={() => fileRef.current?.click()}
              >
                <div className="ap-drop-icon">🖼️</div>
                <div className="ap-drop-text">
                  <span>Click to upload</span> or drag &amp; drop
                </div>
                <div className="ap-drop-hint">PNG, JPG, WEBP up to 10MB</div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhoto(e.target.files[0])}
                  style={{ display: "none" }}
                />
              </div>
            )}

            {/* Tips */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                Photo Tips
              </div>
              {[
                ["🌅", "Shoot in natural daylight for best results"],
                ["📐", "Capture the full car — front ¾ angle works best"],
                ["✨", "Clean the car before photographing"],
                ["🖼️", "Use landscape orientation (wider than tall)"],
              ].map(([icon, tip]) => (
                <div key={tip} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontSize: 14, flexShrink: 0 }}>{icon}</span>
                  <span style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 300, lineHeight: 1.6 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Addproduct
