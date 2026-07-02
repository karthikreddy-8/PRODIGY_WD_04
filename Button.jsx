import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'relative overflow-hidden px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary hover:bg-blue-700 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]',
    secondary: 'bg-secondary hover:bg-purple-700 text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    glass: 'glass text-white hover:bg-white/10',
  };

  return (
    <motion.button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={{ y: -3 }}
      whileTap={{ y: 0 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
