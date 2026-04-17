/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Button from '../Button';
import { TypeAnimation } from 'react-type-animation';


const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-text-col"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
             <span style={{ color: 'var(--accent-red)' }}>Harshitha Balabhadruni</span>
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="hero-subtitle">
            <TypeAnimation
              sequence={[
                'MERN Stack Developer',
                2000,
                'AI & Machine Learning Enthusiast',
                2000,
                'Aspiring Data Analyst',
                2000,
              ]}
              speed={30}
              deletionSpeed={50}
              repeat={Infinity}
              cursor={true}
            />
          </motion.h2>
          
          <motion.p variants={itemVariants} className="hero-desc">
            Building scalable web applications and exploring AI-driven solutions that transform ideas into intelligent systems.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-buttons">
            <Button onClick={() => document.getElementById('projects').scrollIntoView()} icon={ArrowRight}>
              View Projects
            </Button>
            <Button variant="outline" href="#contact" icon={Mail}>
              Contact Me
            </Button>
          </motion.div>
        </motion.div>


      </div>
    </section>
  );
};

export default Hero;
