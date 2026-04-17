/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [ 'C++', 'Python', 'Java', 'JavaScript']
    },
    {
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'React', 'Flask']
    },
    {
      title: 'Database',
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools',
      skills: ['MS Excel, PowerBI']
    },
    {
      title: 'Data Analysis',
      skills: ['Numpy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Seaborn']
    },
    {
      title: 'Version Control',
      skills: ['Git/GitHub']
    }
  ];

  return (
    <section id="skills" style={{ padding: '6rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        <SectionHeader title="Technical Stack" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', marginTop: '2rem' }}>
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-panel"
              style={{ padding: '2rem' }}
            >
              <h3 style={{
                color: 'var(--accent-red)',
                marginBottom: '1.5rem',
                fontSize: '1.5rem',
                borderBottom: '1px solid rgba(229, 9, 20, 0.3)',
                paddingBottom: '0.5rem'
              }}>
                {category.title}
              </h3>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(229, 9, 20, 0.8)', color: '#ffffff' }}
                    style={{
                      background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      cursor: 'default',
                      transition: 'all 0.3s',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
