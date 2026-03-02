import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { personalDetails } from '../data';
import { Link } from 'react-scroll';
import profileImg from '../assets/profile.jpeg';

const Hero = () => {
    return (
        <section id="home" className="min-h-[90vh] flex items-center justify-center px-6 pt-12 relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium"
                    >
                        Portfolio 2026
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                            {personalDetails.name}
                        </span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-lg leading-relaxed font-medium">
                        {personalDetails.tagline}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-70}
                        >
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-8 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 cursor-pointer group shadow-xl shadow-purple-900/20"
                            >
                                View Case Studies
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                        <motion.a
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href="/resume.pdf"
                            download="Sangeetha_Lakshmi_Resume.pdf"
                            className="px-8 py-3 border border-white/10 text-white rounded-lg font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm"
                        >
                            Download Resume
                            <Download size={20} />
                        </motion.a>
                    </div>

                    <div className="flex gap-4 pt-6">
                        {personalDetails.social.map((social) => (
                            <motion.a
                                whileHover={{ y: -5, scale: 1.1 }}
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-purple-400 hover:bg-white/10 transition-all border border-white/10 hover:border-purple-500/30 shadow-sm"
                            >
                                <social.icon size={20} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Visual Content - Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <div className="relative z-10 w-full max-w-[400px] aspect-square mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-3xl blur-3xl animate-pulse"></div>
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative h-full w-full bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-3xl group"
                        >
                            <img
                                src={profileImg}
                                alt="Sangeetha Lakshmi"
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            <div className="absolute inset-0 hidden items-center justify-center bg-slate-800 text-slate-500 font-medium text-center p-4">
                                Image not found.
                            </div>

                            {/* Overlay Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950/90 to-transparent">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)] animate-pulse"></div>
                                    <span className="text-slate-300 font-medium text-xs uppercase tracking-widest">Available for work</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white tracking-tight">{personalDetails.role}</h3>
                            </div>
                        </motion.div>

                        {/* Floating Interaction Elements */}
                        <motion.div
                            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute -right-8 top-10 p-4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">⚛️</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
                            className="absolute -left-8 bottom-20 p-4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">🚀</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
