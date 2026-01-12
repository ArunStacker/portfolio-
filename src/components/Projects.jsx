import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "Student Admission Portal",
        description: "The Student Admission Portal is a responsive web application developed using HTML, CSS, and JavaScript. It automates the student application process with form validation and admin review. This system reduces manual work and improves admission processing efficiency.",
        tags: ["HTML", "CSS", "JAVASCRIPT"],
        github: "https://github.com/ArunStacker/Admission",
        demo: "https://admission-teal.vercel.app/"
    },
    {
        title: "EDUCATIONAL WEBPAGE",
        description: "Developed an educational admissions web application using React, Spring Boot, and SQL. Designed a user-friendly interface with secure authentication and admission form handling. Implemented backend services, database operations, and testing to ensure data accuracy and usability.",
        tags: ["REACT JS", "SPRING BOOT", "SQL"],
        github: "https://github.com/ArunStacker/Educational-Webpage",
        demo: "#https://educational-webpage-beta.vercel.app/"
    },
    {
        title: "BANK ACCOUNT MANAGEMENT SYSTEM",
        description: "simple banking project with features like accounts, transactions, balances, and loans, where the admin can view and verify whether data is inserted successfully and Developed a comprehensive banking system using React,sql and SpringBoot.",
        tags: ["React js", "SPRING BOOT", "SQL"],
        github: "https://github.com/ArunStacker/Banking",
        demo: "https://banking-zeta-sage.vercel.app/"
    }

];

const Projects = () => {
    return (
        <section id="projects" style={{ padding: '6rem 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
                >
                    Featured <span className="text-gradient">Projects</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%' }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                {project.title}
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                                {project.description}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={{
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        color: 'var(--accent-color)',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '15px',
                                        fontSize: '0.875rem'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href={project.github} style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    color: 'var(--text-secondary)', fontSize: '0.9rem'
                                }}>
                                    <Github size={18} /> Code
                                </a>
                                <a href={project.demo} style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    color: 'var(--accent-color)', fontSize: '0.9rem'
                                }}>
                                    <ExternalLink size={18} /> Live Demo
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
