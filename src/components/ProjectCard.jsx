import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectCard({ title, tags, image, link }) {
  const CardContent = (
    <motion.article 
      className="project-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
    >
      <div className="project-card__image-wrapper">
        <motion.img 
          className="project-card__image" 
          src={image} 
          alt={title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        />
      </div>
      <div className="project-card__meta">
        <div>
          <span className="project-card__tags text-nav-meta text-secondary">{tags}</span>
          <h3 className="project-card__title">{title}</h3>
        </div>
        <div className="pill-btn project-card__btn">
          VIEW PROJECT
        </div>
      </div>
    </motion.article>
  );

  return link ? (
    <Link to={link} style={{ display: 'block', opacity: 1 }}>
      {CardContent}
    </Link>
  ) : (
    <div style={{ cursor: 'pointer' }}>
      {CardContent}
    </div>
  );
}
