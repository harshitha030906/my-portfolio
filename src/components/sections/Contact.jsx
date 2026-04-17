/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from 'react-icons/fa';
import SectionHeader from '../SectionHeader';
import Button from '../Button';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '6rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel"
          style={{ padding: '4rem 2rem', borderRadius: '24px' }}
        >
          <h2 className="text-glow-red" style={{ fontSize: '3rem', color: 'var(--accent-red)', marginBottom: '1rem' }}>
            Connect with me!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            I’m always open to discussing new opportunities, collaborations, or ideas. Feel free to reach out!
          </p>

          <Button href="mailto:harshitha3368@gmail.com" variant="primary" icon={Mail}>
            Send Transmission
          </Button>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '4rem' }}>
            {[
              { icon: Github, link: 'https://github.com/harshitha030906' },
              { icon: Linkedin, link: 'https://www.linkedin.com/in/harshitha-balabhadruni-986595357/' },
              { icon: Instagram, link: 'https://www.instagram.com/harshitha.09__' }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: 'var(--accent-red)' }}
                style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}
              >
                <social.icon size={30} />
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>
      
    </section>
  );
};

export default Contact;
