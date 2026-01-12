import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    "Java", "Spring Boot", "Hibernate", "Html",
    "CSS", "JavaScript", "React JS", "SQL",
    "MongoDB", "Docker", "Networking"
];

const Skills = () => {
    return (
        <section id="skills" style={{ padding: '6rem 0', background: 'rgba(255,255,255,0.02)' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
                >
                    My <span className="text-gradient">Tech Stack</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '1.5rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5, borderColor: 'var(--accent-color)' }}
                            className="glass-card"
                            style={{
                                padding: '1.5rem',
                                textAlign: 'center',
                                fontWeight: '600',
                                transition: 'border-color 0.3s'
                            }}
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
