/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import { Database, Brain, Cpu } from 'lucide-react';
import profileImg from '../../assets/profile.jpeg';

const About = () => {
  
  return (
    <section id="about" style={{ padding: '6rem 2rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        <SectionHeader title="Who am I" />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel about-split"
            style={{ 
              gridColumn: '1 / -1', 
              marginBottom: '2rem'
            }}
          >
            <div className="about-split-text">
              <p style={{ fontSize: '2.2rem', lineHeight: 1.2, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--accent-red)' }}>Hi! I'm Harshitha.</strong> 
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                I’m a B.Tech student with a strong interest in building intelligent and impactful digital solutions. I enjoy working at the intersection of web development, data, and artificial intelligence, where I can turn ideas into meaningful applications.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                I have experience developing projects like a content audit tool for analyzing data-driven
                insights and a smart tourist safety system focused on real-world problem solving.
                These experiences have helped me strengthen my skills in problem-solving, system design, and practical implementation.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                Currently, I’m focused on improving my skills in full-stack development, machine learning, 
                and data analysis while building projects that create real value.
                My goal is to become a skilled AI engineer and contribute to innovative, real-world solutions.
              </p>
            </div>

            <div className="about-split-img-wrapper">
               <img src={profileImg} alt="Harshitha - Profile" className="about-split-img" />
               <div className="about-split-overlay"></div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
