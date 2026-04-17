/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const navLinks = ['About', 'Skills', 'Projects', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.3s ease-in-out',
        background: scrolled ? 'rgba(255, 255, 255, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.3)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.05)' : 'none',
      }}
    >
      <a href="#home" style={{ textDecoration: 'none' }}>
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={navItemVariants}
          whileHover={{ 
            scale: 1.1, 
            rotate: 5, 
            boxShadow: '0 0 20px rgba(246, 68, 77, 0.6)' 
          }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '45px',
            height: '45px',
            borderRadius: '50%',
            border: '2px solid var(--accent-red)',
            background: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(4px)',
            boxShadow: '0 0 10px rgba(246, 68, 77, 0.3)',
            fontFamily: 'var(--font-heading)',
            fontWeight: 900,
            fontSize: '1.4rem',
            color: '#f8fafc',
            cursor: 'pointer',
          }}
        >
          <span className="text-glow-red" style={{ transform: 'translateY(1px)' }}>H</span>
        </motion.div>
      </a>

      <ul style={{ display: 'flex', gap: '2rem' }}>
        {navLinks.map((link, i) => (
          <motion.li
            key={link}
            custom={i + 1}
            initial="hidden"
            animate="visible"
            variants={navItemVariants}
          >
            <a
              href={`#${link.toLowerCase()}`}
              style={{
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                transition: 'color 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-red)';
                e.currentTarget.classList.add('text-glow-red');
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.classList.remove('text-glow-red');
              }}
            >
              {link}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
