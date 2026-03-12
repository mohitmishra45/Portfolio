import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-24 relative z-10 bg-[#07070a]">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white section-heading tracking-tight mb-4">
                        Contact <span className="text-emerald-400">Me</span>
                    </h2>
                    <h3 className="text-xl text-gray-300 font-medium mb-4">Get in touch</h3>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Feel free to reach out if you want to collaborate, discuss a project, or just connect.
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Side: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="glass-card p-8 bg-[#11111a] border border-white/10 rounded-2xl h-full flex flex-col hover-border-accent transition-all duration-300">
                            <form className="flex flex-col gap-6 flex-grow" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Name"
                                        className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-gray-300 text-sm font-bold mb-2">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Email"
                                        className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                                    />
                                </div>

                                <div className="flex-grow">
                                    <label htmlFor="message" className="block text-gray-300 text-sm font-bold mb-2">Subject</label>
                                    <textarea
                                        id="message"
                                        placeholder="Message"
                                        rows="5"
                                        className="w-full h-32 resize-none bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="align-self-start self-start px-8 py-3 bg-[#1e3a8a] hover:bg-emerald-500 hover:text-black text-white rounded-lg font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Right Side: Contact Info & Socials */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="glass-card p-8 bg-[#11111a] border border-white/10 rounded-2xl h-full flex flex-col justify-between hover-border-accent transition-all duration-300">
                            <div>
                                {/* Email Info */}
                                <div className="mb-8">
                                    <h4 className="text-gray-300 font-bold flex items-center gap-2 mb-3">
                                        <i className="fas fa-envelope text-gray-400"></i> Contact Info
                                    </h4>
                                    <div className="flex items-center gap-4 bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-gray-300 hover:border-emerald-500/30 transition-colors">
                                        <i className="fas fa-envelope text-gray-500"></i>
                                        <span>mohitmishra9707@gmail.com</span>
                                    </div>
                                </div>

                                {/* Location Info */}
                                <div className="mb-8">
                                    <h4 className="text-gray-300 font-bold flex items-center gap-2 mb-3">
                                        <i className="fas fa-map-marker-alt text-gray-400 relative ml-1 mr-1"></i> Location
                                    </h4>
                                    <div className="flex items-center gap-4 bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-gray-300 hover:border-emerald-500/30 transition-colors">
                                        <i className="fas fa-globe-asia text-gray-500"></i>
                                        <span>India</span>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="flex gap-4 mb-8">
                                    <a href="https://github.com/mohitmishra45" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#1a1a24] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 hover:-translate-y-1 transition-all">
                                        <i className="fab fa-github"></i>
                                    </a>
                                    <a href="https://linkedin.com/in/mohitmishra45" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#1a1a24] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:-translate-y-1 transition-all">
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a24] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FFA116] hover:border-[#FFA116]/40 hover:-translate-y-1 transition-all">
                                        {/* Using generic bold code icon for Leetcode since font awesome standard free doesn't have it */}
                                        <i className="fas fa-code"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a24] border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00EA64] hover:border-[#00EA64]/40 hover:-translate-y-1 transition-all">
                                        <i className="fab fa-hackerrank"></i>
                                    </a>
                                </div>
                            </div>

                            {/* Download Resume Button */}
                            <a
                                href="/assets/CV.pdf"
                                download="Mohit_Kumar_Mishra_CV.pdf"
                                className="w-full py-4 bg-[#1e3a8a] hover:bg-emerald-500 hover:text-black hover:shadow-accent text-white rounded-lg flex items-center justify-center gap-2 font-bold transition-all duration-300"
                            >
                                <i className="fas fa-download"></i> Download Resume
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
