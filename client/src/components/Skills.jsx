import React from 'react';
import { motion } from 'framer-motion';

const Skills = ({ data: skillsData }) => {
    return (
        <section id="skills" className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-white section-heading">
                        My <span className="text-emerald-400">Skills</span>
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        Technologies and tools I work with to build intelligent solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(skillsData || []).map((skillGroup, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card p-8 group hover-border-accent bg-[#0d0d16]/80 flex flex-col items-center text-center relative overflow-hidden"
                        >
                            {/* Glowing BG effect behind icon */}
                            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all duration-500"></div>

                            {/* Icon */}
                            <div className="w-16 h-16 rounded-2xl bg-[#1a1a24] border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-emerald-500/40 transition-all duration-300">
                                <i className={`fas ${skillGroup.icon} text-3xl text-gradient`}></i>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-6 relative z-10 w-full pb-4 border-b border-white/5">
                                {skillGroup.category}
                            </h3>

                            {/* Dense Skill Grid */}
                            <div className="flex flex-wrap justify-center gap-2 relative z-10">
                                {skillGroup.items.map(item => (
                                    <span
                                        key={item}
                                        className="px-3 py-1.5 text-sm font-medium bg-[#151520] border border-gray-700/50 text-gray-300 rounded-md hover:text-emerald-400 hover:border-emerald-500/40 transition-colors cursor-default"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
