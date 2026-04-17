/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: '3rem' }}
    >
      <h2
        className="text-glow-red"
        style={{
          fontSize: '2.5rem',
          color: 'var(--accent-red)',
          marginBottom: '0.5rem',
          display: 'inline-block'
        }}
      >
        {title}
      </h2>
      <div style={{
        height: '4px',
        width: '60px',
        background: 'linear-gradient(90deg, var(--accent-red), var(--accent-blue))',
        borderRadius: '2px',
        marginBottom: '1rem'
      }}></div>
      {subtitle && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
