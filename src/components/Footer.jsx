import { useEffect, useState } from "react";

function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true); // trigger animation on load
  }, []);
  const e = { preventDefault: () => {} };

  return (
    <footer className={`footer ${show ? "show" : ""}`}>
      <p className="footer-text">
        Developed by <span className="highlight">Ryan</span> &copy; 2026
      </p>

      <div className="footer-line"></div>
    </footer>
  );
}

export default Footer;