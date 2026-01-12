import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '6rem 0', background: 'rgba(255,255,255,0.02)' }}>
            <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}
                >
                    Get In <span className="text-gradient">Touch</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}
                >
                    I'm currently looking for new opportunities. here’s any opportunity available, please consider me. Thank you 😊
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}
                >
                    <a href="https://github.com/ArunStacker" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} className="hover:text-white">
                        <Github size={30} />
                    </a>
                    <a href="https://www.linkedin.com/in/Aruncodes/" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>
                        <Linkedin size={30} />
                    </a>
                    <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>
                        <Twitter size={30} />
                    </a>
                    <a href="Arunkumar2003arun@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>
                        <Mail size={30} />
                    </a>
                </motion.div>

                <motion.a
                    href="mailto:Arunkumar2003arun@gmail.com"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        display: 'inline-block',
                        background: 'var(--gradient-main)',
                        color: 'white',
                        padding: '1rem 3rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        fontSize: '1.125rem',
                        boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)'
                    }}
                >
                    Mail Me
                </motion.a>
            </div>
        </section>
    );
};

export default Contact;
