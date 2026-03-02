import React from 'react';
import { motion } from 'framer-motion';
import { aboutMe } from '../data';

const About = () => {
    return (
        <section id="about" className="py-12 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-[1600px] mx-auto w-full"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Left Side: About Me */}
                        <div>
                            <div className="mb-8">
                                <span className="text-purple-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Discovery</span>
                                <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 mb-6 inline-block tracking-tight">
                                    About Me
                                </h2>
                                <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                            </div>
                            <p className="text-xl text-slate-400 leading-relaxed font-medium">
                                {aboutMe.summary}
                            </p>
                        </div>

                        {/* Right Side: Education */}
                        <div>
                            <h3 className="text-2xl font-bold mb-10 text-white tracking-tight border-l-4 border-purple-600 pl-6">Education</h3>
                            <div className="space-y-6">
                                {aboutMe.education.map((edu, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.2, duration: 0.5 }}
                                        viewport={{ once: true }}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-[#161b22]/40 backdrop-blur-xl rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all shadow-2xl group"
                                    >
                                        <div>
                                            <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{edu.degree}</h4>
                                            <p className="text-purple-400/80 font-semibold mt-1 text-sm">{edu.institution}</p>
                                        </div>
                                        <div className="mt-4 sm:mt-0 text-left sm:text-right">
                                            <span className="block text-slate-500 text-xs font-bold uppercase tracking-wider">{edu.year}</span>
                                            <span className="block text-slate-300 font-bold mt-1 text-sm">{edu.grade}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
