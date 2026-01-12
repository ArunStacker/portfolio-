import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={{ padding: '6rem 0' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <p style={{
                        fontSize: '1.125rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.8,
                        marginBottom: '1.5rem'
                    }}>
                        I have strong knowledge in software development, having completed a one-year course at QSpiders. I also have 1.3 years of experience as a Quality Analyst at Wipro Technologies.
                    </p>
                    <p style={{
                        fontSize: '1.125rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.8
                    }}>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
