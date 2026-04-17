/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import SectionHeader from '../SectionHeader';
import Button from '../Button';

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const sectionRef = useRef(null);

  // Handle screen resize (for responsiveness)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const projects = [
    {
      title: 'Smart Tourist Safety',
      desc: 'A web-based safety application that helps tourists locate nearby hospitals and police stations using real-time geolocation.',
      tags: ['Flask', 'JavaScript', 'GeoLocation'],
      github: 'https://github.com/harshitha030906/smart-tourist-safety'
    },
    {
      title: 'Content Audit & SEO Tool',
      desc: 'A full-stack platform that analyzes website content and provides AI-driven SEO insights and optimization suggestions.',
      tags: ['MERN', 'Gemini API', 'Firecrawl'],
      github: 'https://github.com/harshitha030906/content-audit-tool'
    },
    {
      title: 'Customer Behaviour Analysis',
      desc: 'A data-driven analysis project that explores customer purchasing patterns and segments users using machine learning techniques to uncover actionable business insights.',
      tags: ['Python', 'Pandas', 'Data Analysis', 'PowerBI'],
      github: 'https://github.com/harshitha030906/customer_behaviour_analysis'
    },
    {
      title: 'Mail Interface System',
      desc: 'A dynamic web-based email interface that allows users to send, receive, and manage messages through an interactive and responsive UI.',
      tags: ['JavaScript', 'HTML', 'CSS', 'API'],
      github: 'https://github.com/harshitha030906/mail-interface'
    }
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 2);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: '5rem 2rem' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeader title="Projects" />

        {/* GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(1, 1fr)',
            gap: '2rem',
            marginTop: '3rem'
          }}
        >
          <AnimatePresence>
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.4)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 20px 40px rgba(229, 9, 20, 0.15)'
                }}
              >
                {/* TITLE */}
                <h3
                  style={{
                    fontSize: '1.5rem',
                    marginBottom: '1rem',
                    color: 'var(--text-primary)',
                    fontWeight: 700
                  }}
                >
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    marginBottom: '1.5rem',
                    lineHeight: 1.6
                  }}
                >
                  {project.desc}
                </p>

                {/* HASHTAGS */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--accent-blue)',
                        fontWeight: 500,
                        background: 'rgba(37, 99, 235, 0.1)',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '8px'
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* BUTTON */}
                {project.github !== '#' && (
                  <Button variant="primary" href={project.github} icon={Github}>
                    GitHub
                  </Button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* SHOW MORE / LESS */}
        {projects.length > 2 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '3rem'
            }}
          >
            <Button
              variant="outline"
              onClick={() => {
                const newState = !showAll;
                setShowAll(newState);

                // Scroll to top when collapsing
                if (!newState && sectionRef.current) {
                  setTimeout(() => {
                    sectionRef.current.scrollIntoView({
                      behavior: 'smooth'
                    });
                  }, 100);
                }
              }}
              icon={showAll ? ChevronUp : ChevronDown}
            >
              {showAll ? 'Show Less' : 'Show More Projects'}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;