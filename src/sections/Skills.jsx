import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data';

const Skills = () => {
    return (
        <section id="skills" className="py-12 relative overflow-hidden bg-[#0a0b14]/50">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-12 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-purple-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block"
                    >
                        Capabilities
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-white tracking-tight">Skills & Expertise</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={skillGroup.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="p-8 bg-[#161b22]/40 backdrop-blur-3xl rounded-3xl border border-white/5 hover:border-purple-500/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 group"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-xl border border-purple-500/20">
                                    <skillGroup.icon size={26} />
                                </div>
                                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors uppercase tracking-wider">{skillGroup.category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((item) => (
                                    <span
                                        key={item}
                                        className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-[12px] text-slate-300 hover:text-white hover:border-purple-500/40 hover:bg-white/10 transition-all cursor-default shadow-sm font-black tracking-wide"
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
