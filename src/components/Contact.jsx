import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .cm-root * { box-sizing: border-box; margin: 0; padding: 0; }

  .cm-root {
    font-family: 'DM Sans', sans-serif;
    background: #0e0e0f;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1.5rem;
    color: #e8e6df;
  }

  .cm-card {
    width: 100%;
    max-width: 640px;
    background: #161618;
    border: 0.5px solid rgba(255,255,255,0.09);
    border-radius: 20px;
    overflow: hidden;
  }

  .cm-top {
    padding: 2.5rem 2.5rem 2rem;
    border-bottom: 0.5px solid rgba(255,255,255,0.07);
    position: relative;
  }

  .cm-accent-line {
    position: absolute;
    top: 0; left: 2.5rem;
    width: 48px; height: 2px;
    background: #c9a96e;
    border-radius: 0 0 2px 2px;
  }

  .cm-eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #c9a96e;
    margin-bottom: 0.75rem;
  }

  .cm-title {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(28px, 5vw, 38px);
    font-weight: 400;
    line-height: 1.15;
    color: #f0ede6;
    margin-bottom: 0.6rem;
  }

  .cm-title em {
    font-style: italic;
    color: #c9a96e;
  }

  .cm-subtitle {
    font-size: 14px;
    color: rgba(232,230,223,0.5);
    line-height: 1.65;
  }

  .cm-body {
    padding: 2rem 2.5rem 2.5rem;
  }

  .cm-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 14px;
  }

  .cm-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .cm-field.full {
    grid-column: 1 / -1;
  }

  .cm-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: rgba(232,230,223,0.45);
  }

  .cm-input,
  .cm-select,
  .cm-textarea {
    width: 100%;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #e8e6df;
    background: rgba(255,255,255,0.04);
    border: 0.5px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 11px 14px;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    appearance: none;
  }

  .cm-input::placeholder,
  .cm-textarea::placeholder {
    color: rgba(232,230,223,0.22);
  }

  .cm-input:focus,
  .cm-select:focus,
  .cm-textarea:focus {
    border-color: rgba(201,169,110,0.5);
    background: rgba(201,169,110,0.04);
  }

  .cm-input.error,
  .cm-textarea.error {
    border-color: rgba(224,76,76,0.6);
  }

  .cm-select {
    background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='rgba(232,230,223,0.35)' stroke-width='1.3' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    cursor: pointer;
  }

  .cm-select option {
    background: #1e1e20;
    color: #e8e6df;
  }

  .cm-textarea {
    resize: vertical;
    min-height: 120px;
    line-height: 1.65;
  }

  .cm-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.75rem;
    flex-wrap: wrap;
    gap: 12px;
  }

  .cm-availability {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: rgba(232,230,223,0.4);
  }

  .cm-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 6px rgba(74,222,128,0.5);
    flex-shrink: 0;
  }

  .cm-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: #0e0e0f;
    background: #c9a96e;
    border: none;
    border-radius: 10px;
    padding: 11px 22px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: background 0.2s, transform 0.1s;
    letter-spacing: 0.01em;
  }

  .cm-btn:hover { background: #d4b87a; }
  .cm-btn:active { transform: scale(0.97); }

  .cm-btn-arrow {
    transition: transform 0.2s;
  }

  .cm-btn:hover .cm-btn-arrow {
    transform: translateX(3px);
  }

  .cm-divider {
    border: none;
    border-top: 0.5px solid rgba(255,255,255,0.07);
    margin: 2rem 0 1.5rem;
  }

  .cm-channels-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(232,230,223,0.3);
    margin-bottom: 0.85rem;
  }

  .cm-channels {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .cm-channel {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 13px;
    background: rgba(255,255,255,0.03);
    border: 0.5px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    text-decoration: none;
  }

  .cm-channel:hover {
    border-color: rgba(201,169,110,0.3);
    background: rgba(201,169,110,0.05);
  }

  .cm-channel-icon {
    width: 28px; height: 28px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    background: rgba(255,255,255,0.06);
  }

  .cm-channel-name {
    font-size: 12px;
    font-weight: 500;
    color: #e8e6df;
    line-height: 1.2;
  }

  .cm-channel-handle {
    font-size: 11px;
    color: rgba(232,230,223,0.35);
  }

  /* Success state */
  .cm-success {
    padding: 4rem 2.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 14px;
  }

  .cm-check-ring {
    width: 56px; height: 56px;
    border-radius: 50%;
    border: 0.5px solid rgba(201,169,110,0.4);
    display: flex; align-items: center; justify-content: center;
    animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  @keyframes scaleIn {
    from { transform: scale(0.5); opacity: 0; }
    to   { transform: scale(1);   opacity: 1; }
  }

  .cm-success-title {
    font-family: 'Instrument Serif', serif;
    font-size: 26px;
    font-weight: 400;
    color: #f0ede6;
  }

  .cm-success-sub {
    font-size: 14px;
    color: rgba(232,230,223,0.45);
    max-width: 280px;
    line-height: 1.6;
  }

  .cm-btn-ghost {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: rgba(232,230,223,0.5);
    background: transparent;
    border: 0.5px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 9px 20px;
    cursor: pointer;
    margin-top: 8px;
    transition: border-color 0.2s, color 0.2s;
  }

  .cm-btn-ghost:hover {
    border-color: rgba(255,255,255,0.25);
    color: #e8e6df;
  }

  @media (max-width: 520px) {
    .cm-top, .cm-body { padding-left: 1.5rem; padding-right: 1.5rem; }
    .cm-grid { grid-template-columns: 1fr; }
    .cm-channels { grid-template-columns: 1fr; }
    .cm-footer { flex-direction: column; align-items: flex-start; }
  }
`;

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#c9a96e" strokeWidth="1.5"/>
    <polyline points="22,6 12,13 2,6" stroke="#c9a96e" strokeWidth="1.5"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" stroke="#c9a96e" strokeWidth="1.5"/>
    <rect x="2" y="9" width="4" height="12" stroke="#c9a96e" strokeWidth="1.5"/>
    <circle cx="4" cy="4" r="2" stroke="#c9a96e" strokeWidth="1.5"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowIcon = () => (
  <svg className="cm-btn-arrow" width="13" height="13" viewBox="0 0 14 14" fill="none">
    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M5 13l5 5L19 7" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const topics = [
  "Project inquiry",
  "Collaboration",
  "Speaking / Events",
  "Press & Media",
  "Just saying hi",
];

const channels = [
  { label: "Email", handle: "hello@you.com", Icon: EmailIcon },
  { label: "LinkedIn", handle: "/in/yourname", Icon: LinkedInIcon },
  { label: "GitHub", handle: "@yourhandle", Icon: GitHubIcon },
];

const Contact = () => {
const [form, setForm] = useState({ firstName: "", lastName: "", email: "", topic: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = true;
    if (!form.message.trim()) errs.message = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) setSubmitted(true);
  };

  const reset = () => {
    setForm({ firstName: "", lastName: "", email: "", topic: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="cm-root">
        <div className="cm-card">
          <div className="cm-top">
            <div className="cm-accent-line" />
            <p className="cm-eyebrow">Get in touch</p>
            <h1 className="cm-title">Let's start a <em>conversation</em></h1>
            <p className="cm-subtitle">Have a project in mind or just want to say hello? Fill in the form and I'll get back to you within 24 hours.</p>
          </div>

          {submitted ? (
            <div className="cm-success">
              <div className="cm-check-ring"><CheckIcon /></div>
              <p className="cm-success-title">Message sent!</p>
              <p className="cm-success-sub">Thanks for reaching out. I'll be in touch soon.</p>
              <button className="cm-btn-ghost" onClick={reset}>Send another message</button>
            </div>
          ) : (
            <div className="cm-body">
              <div className="cm-grid">
                <div className="cm-field">
                  <label className="cm-label">First name</label>
                  <input className="cm-input" type="text" placeholder="Ada" value={form.firstName} onChange={set("firstName")} />
                </div>
                <div className="cm-field">
                  <label className="cm-label">Last name</label>
                  <input className="cm-input" type="text" placeholder="Lovelace" value={form.lastName} onChange={set("lastName")} />
                </div>
                <div className="cm-field">
                  <label className="cm-label">Email address *</label>
                  <input className={`cm-input${errors.email ? " error" : ""}`} type="email" placeholder="ada@example.com" value={form.email} onChange={(e) => { set("email")(e); setErrors((err) => ({ ...err, email: false })); }} />
                </div>
                <div className="cm-field">
                  <label className="cm-label">Topic</label>
                  <select className="cm-select cm-input" value={form.topic} onChange={set("topic")}>
                    <option value="" disabled>Select a topic</option>
                    {topics.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="cm-field full">
                  <label className="cm-label">Message *</label>
                  <textarea className={`cm-textarea${errors.message ? " error" : ""}`} placeholder="Tell me what's on your mind…" value={form.message} onChange={(e) => { set("message")(e); setErrors((err) => ({ ...err, message: false })); }} />
                </div>
              </div>

              <div className="cm-footer">
                <span className="cm-availability">
                  <span className="cm-dot" />
                  Usually replies within a day
                </span>
                <button className="cm-btn" onClick={handleSubmit}>
                  Send message <ArrowIcon />
                </button>
              </div>

              <hr className="cm-divider" />

              <p className="cm-channels-label">Or reach out directly</p>
              <div className="cm-channels">
                {channels.map(({ label, handle, Icon }) => (
                  <a key={label} className="cm-channel" href="https://github.com/Ryan-Bit-cmd" target="_blank" rel="noopener noreferrer">
                    <div className="cm-channel-icon"><Icon /></div>
                    <div>
                      <p className="cm-channel-name">{label}</p>
                      <p className="cm-channel-handle">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default Contact;