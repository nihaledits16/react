import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__brand text-nav-meta">
        © <span className="footer__year">{currentYear}</span> NIHAL SURYAWANSHI
      </div>
      <div className="footer__links">
        <a href="#" className="footer__link text-nav-meta">INSTAGRAM</a>
        <a href="#" className="footer__link text-nav-meta">LINKEDIN</a>
        <a href="#" className="footer__link text-nav-meta">BEHANCE</a>
      </div>
    </footer>
  );
}
