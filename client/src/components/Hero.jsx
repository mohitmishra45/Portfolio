import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TypingEffect = ({ text, delay = 0 }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, 100);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text]);

    return (
        <span className="relative">
            {displayText}
            <span className="w-1 h-6 bg-emerald-400 absolute right-[-8px] top-1/2 -translate-y-1/2 animate-pulse"></span>
        </span>
    );
};

const Hero = ({ data }) => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative z-10 pt-20 pb-12 overflow-hidden">
            {/* Background ambient glow matching reference */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            <div className="max-w-5xl mx-auto px-6 w-full text-center relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <h3 className="text-emerald-400 font-mono text-lg md:text-xl font-medium tracking-wide">
                        Hello, World! I am
                    </h3>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
                        {data?.name || "Mohit Kumar Mishra"}
                    </h1>

                    <h2 className="text-3xl md:text-5xl font-bold text-gray-300">
                        I'm an <span className="text-gradient"><TypingEffect text="Aspiring Data Science Engineer" /></span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mt-6">
                        I build exceptional and accessible data-driven solutions. Passionate about transforming raw data into elegant, predictive, and scalable intelligent systems.
                    </p>

                    {/* Buttons matching the reference (Solid green and Outline green) */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10 pt-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3.5 rounded-full bg-emerald-500 text-black font-bold text-lg shadow-accent hover:bg-emerald-400 transition-colors w-full sm:w-auto"
                        >
                            View My Work
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3.5 rounded-full bg-transparent border-2 border-emerald-500 text-emerald-400 font-bold text-lg hover:bg-emerald-500/10 transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
                        >
                            Contact Me
                        </motion.a>
                    </div>

                    {/* Socials & Scroll Down Indicator */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="mt-20 pt-10 flex flex-col items-center gap-6"
                    >
                        <div className="flex gap-6 text-gray-400">
                            <a href="https://github.com/mohitmishra45" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors transform hover:-translate-y-1 duration-300">
                                <i className="fab fa-github text-2xl"></i>
                            </a>
                            <a href="https://linkedin.com/in/mohitmishra45" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors transform hover:-translate-y-1 duration-300">
                                <i className="fab fa-linkedin-in text-2xl"></i>
                            </a>
                            <a href="mailto:mohit@example.com" className="hover:text-emerald-400 transition-colors transform hover:-translate-y-1 duration-300">
                                <i className="fas fa-envelope text-2xl"></i>
                            </a>
                        </div>

                        <div className="flex flex-col items-center text-gray-500 mt-4 animate-bounce">
                            <span className="text-sm font-mono tracking-widest mb-2 uppercase">Scroll Down</span>
                            <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
                                <div className="w-1 h-2 bg-gray-500 rounded-full animate-ping"></div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
