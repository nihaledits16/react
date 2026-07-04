import React from 'react';
import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
      }}
    >
      <div className="loader__text">
        NIHAL SURYAWANSHI
        <span class="loader__line"></span>
      </div>
    </motion.div>
  );
}
