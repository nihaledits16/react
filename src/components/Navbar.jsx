import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('work');
  const location = useLocation();
  const navigate = useNavigate();
  let lastScrollY = 0;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide nav on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsNavHidden(true);
      } else {
        setIsNavHidden(false);
      }
      lastScrollY = currentScrollY;

      // Track active section on home page
      if (location.pathname === '/') {
        const sections = ['work', 'about', 'skills', 'process', 'contact'];
        const scrollPosition = window.scrollY + 200;

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (location.pathname !== '/') {
      // Navigate to home and then scroll
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          window.scrollTo({
            top: el.offsetTop - 100,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        window.scrollTo({
          top: el.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    }
  };

  const navItems = [
    { label: 'WORK', id: 'work' },
    { label: 'ABOUT', id: 'about' },
    { label: 'SKILLS', id: 'skills' },
    { label: 'PROCESS', id: 'process' },
    { label: 'CONTACT', id: 'contact' },
  ];

  return (
    <>
      <nav className={`nav ${isNavHidden ? 'nav--hidden' : ''}`}>
        <Link to="/" className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          NIHAL SURYAWANSHI
        </Link>

        <div className="nav__links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavLinkClick(e, item.id)}
              className={`nav__link ${
                location.pathname === '/' && activeSection === item.id ? 'nav__link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button 
          className="nav__menu-btn" 
          onClick={() => {
            setIsMobileMenuOpen(true);
            document.body.style.overflow = 'hidden';
          }}
          aria-label="Open Menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            <button
              className="mobile-menu__close"
              onClick={() => {
                setIsMobileMenuOpen(false);
                document.body.style.overflow = '';
              }}
              aria-label="Close Menu"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                close
              </span>
            </button>

            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  document.body.style.overflow = '';
                  handleNavLinkClick(e, item.id);
                }}
                className="mobile-menu__link"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
