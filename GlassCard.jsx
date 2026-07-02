import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = true, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverEffect ? { y: -10, scale: 1.02 } : {}}
      className={`glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.2)] hover:border-primary/30 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
