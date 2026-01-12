import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '1.5rem 0',
            backdropFilter: 'blur(10px)',
            background: 'rgba(10, 10, 10, 0.5)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ fontWeight: 'bold', fontSize: '1.5rem' }}
                >
                    Arunkumar<span className="text-gradient"> Software developer</span>
                </motion.div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    {['About', 'Projects', 'Contact'].map((item, index) => (
                        <motion.a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}
                            whileHover={{ color: 'var(--text-primary)' }}
                        >
                            {item}
                        </motion.a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
