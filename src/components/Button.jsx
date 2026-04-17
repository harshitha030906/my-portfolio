/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', href, icon: Icon }) => {
  const isPrimary = variant === 'primary';
  
  const baseStyle = {
    padding: '0.8rem 1.5rem',
    borderRadius: '8px',
    fontFamily: 'var(--font-heading)',
    fontWeight: 600,
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    border: isPrimary ? '1px solid transparent' : '1px solid var(--accent-blue)',
    background: isPrimary ? 'var(--accent-red)' : 'transparent',
    color: isPrimary ? '#ffffff' : 'var(--accent-blue)',
  };

  const Content = (
    <motion.button
      onClick={onClick}
      style={baseStyle}
      whileHover={{
        scale: 1.02,
        boxShadow: isPrimary 
          ? '0 8px 20px rgba(229, 9, 20, 0.4)'
          : '0 8px 15px rgba(37, 99, 235, 0.3)',
        borderColor: isPrimary ? 'transparent' : 'var(--accent-red)',
        color: isPrimary ? '#ffffff' : 'var(--accent-red)'
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
      {Icon && <Icon size={18} />}
    </motion.button>
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a href={href} target={isExternal ? "_blank" : "_self"} rel={isExternal ? "noopener noreferrer" : ""} style={{ textDecoration: 'none' }}>
        {Content}
      </a>
    );
  }

  return Content;
};

export default Button;
