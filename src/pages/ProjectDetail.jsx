import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectDetail() {
  useEffect(() => {
    // Scroll to top on page render
    window.scrollTo(0, 0);
  }, []);

  const galleryItems = [
    { src: '/ticket_1.png', title: 'Voucher Layout v1', number: '01 / 06' },
    { src: '/ticket_2.png', title: 'Royal Blue Variant', number: '02 / 06' },
    { src: '/ticket_3.png', title: 'Full Composition', number: '03 / 06' },
    { src: '/ticket_4.png', title: 'Secondary Layout', number: '04 / 06' },
    { src: '/ticket_5.png', title: 'Structural Detail', number: '05 / 06' },
    { src: '/ticket_6.png', title: 'Final Variation', number: '06 / 06' },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  return (
    <motion.main 
      className="project-detail-main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="project-hero container">
        <motion.h1 
          className="project-hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          TEACHER APPRECIATION VOUCHERS
        </motion.h1>
        
        <motion.p 
          className="project-hero__client"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Symbiosis Medical Centre x GEMS Wellington Academy
        </motion.p>
        
        <motion.p 
          className="project-hero__description text-body-md text-secondary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          This project focuses on creating a premium, clean brand identity for appreciation vouchers. The design uses a strong royal blue and white palette with ticket-inspired structural elements.
        </motion.p>
      </section>

      {/* Info Grid */}
      <section className="project-info container hairline-border-t">
        <div className="project-info-grid">
          <motion.div 
            className="project-info-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h3>Concept</h3>
            <p className="text-body-md">
              Translating appreciation into a physical artifact. The ticket-cut edges and starburst details evoke a sense of exclusivity and celebration.
            </p>
          </motion.div>
          
          <motion.div 
            className="project-info-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3>Color & Typography</h3>
            <p className="text-body-md">
              Utilizing a high-contrast palette of Royal Blue and Pure White to ensure maximum legibility and a professional medical-educational aesthetic.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="project-gallery container hairline-border-t">
        <motion.div 
          className="project-gallery__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {galleryItems.map((item, index) => (
            <motion.div 
              key={index}
              className="gallery-item"
              variants={fadeInUp}
            >
              <div className="gallery-item__frame">
                <motion.img 
                  className="gallery-item__img" 
                  src={item.src} 
                  alt={item.title} 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                />
              </div>
              <div className="gallery-item__meta">
                <span className="text-nav-meta">{item.title}</span>
                <span className="text-nav-meta text-secondary">{item.number}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Next Project */}
      <section className="next-project-section container hairline-border-t">
        <p className="text-nav-meta text-secondary">Next Project</p>
        <Link to="/#work" className="reveal">
          EDITORIAL DESIGN →
        </Link>
      </section>
    </motion.main>
  );
}
