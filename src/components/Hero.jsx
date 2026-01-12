import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Terminal, Cpu, FileText } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '80px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '10%',
                width: '300px',
                height: '300px',
                background: 'var(--accent-color)',
                filter: 'blur(150px)',
                opacity: 0.2,
                borderRadius: '50%'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '10%',
                width: '400px',
                height: '400px',
                background: '#a855f7',
                filter: 'blur(150px)',
                opacity: 0.2,
                borderRadius: '50%'
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={{
                        display: 'inline-block',
                        padding: '0.5rem 1.5rem',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '50px',
                        background: 'var(--glass-bg)',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem',
                        color: 'var(--accent-color)'
                    }}>

                    </span>

                    <h1 style={{
                        fontSize: 'clamp(3rem, 5vw, 5rem)',
                        fontWeight: '800',
                        lineHeight: 1.1,
                        marginBottom: '1.5rem'
                    }}>
                        Hi, I'm Arun <br />
                        <span className="text-gradient">Front & Back End developer</span>
                    </h1>

                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 2.5rem'
                    }}>
                        I Have knowledge in Front End | Back End development |<br></br> Wordpress | Oracle Cloud ERP
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: 'var(--text-primary)',
                                color: 'var(--bg-color)',
                                padding: '1rem 2rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            View Work <ArrowRight size={20} />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05, backgroundColor: 'var(--glass-bg)' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-primary)',
                                padding: '1rem 2rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            Contact Me
                        </motion.a>
                        <motion.a
                            href="https://drive.google.com/drive/folders/19GUnQzZN3UVNnLWcF9B48FQq0eFON5Vw?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, backgroundColor: 'var(--glass-bg)' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-primary)',
                                padding: '1rem 2rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                backdropFilter: 'blur(10px)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            Resume
                        </motion.a>
                    </div>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    style={{ position: 'absolute', top: '10%', left: '0%', opacity: 0.5 }}
                >
                    <Code size={40} color="var(--text-secondary)" />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    style={{ position: 'absolute', bottom: '20%', right: '5%', opacity: 0.5 }}
                >
                    <Terminal size={40} color="var(--text-secondary)" />
                </motion.div>
                <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
                    style={{ position: 'absolute', top: '30%', right: '15%', opacity: 0.3 }}
                >
                    <Cpu size={30} color="var(--text-secondary)" />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;

