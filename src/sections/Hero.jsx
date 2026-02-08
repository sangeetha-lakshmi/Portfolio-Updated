import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { personalDetails } from '../data';
import { Link } from 'react-scroll';
import profileImg from '../assets/profile.jpeg';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center bg-white px-6 pt-20">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <div className="inline-block px-3 py-1 bg-purple-100 border border-purple-200 rounded-full text-purple-600 text-sm font-medium tracking-wide">
                        Portfolio 2026
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                            {personalDetails.name}
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                        {personalDetails.tagline}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="px-8 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 cursor-pointer group shadow-lg shadow-purple-200"
                        >
                            View My Work
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a
                            href="/resume.pdf"
                            download="Sangeetha_Lakshmi_Resume.pdf"
                            className="px-8 py-3 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                            Download CV
                            <Download size={20} />
                        </a>
                    </div>

                    <div className="flex gap-4 pt-6">
                        {personalDetails.social.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-gray-50 rounded-full text-gray-500 hover:text-purple-600 hover:bg-white transition-all border border-gray-200 hover:border-purple-200 shadow-sm"
                            >
                                <social.icon size={20} />
                            </a>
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
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative h-full w-full bg-white rounded-3xl overflow-hidden border-2 border-white shadow-2xl"
                        >
                            {/* Placeholder for user image - instructions to replace */}
                            <img
                                src={profileImg}
                                alt="Sangeetha Lakshmi"
                                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            <div className="absolute inset-0 hidden items-center justify-center bg-gray-100 text-gray-500 font-medium text-center p-4">
                                Image not found. <br /> Please save your photo as <br /> 'src/assets/profile.jpg'
                            </div>

                            {/* Overlay Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white/90 to-transparent">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                                    <span className="text-gray-800 font-medium text-sm">Available for work</span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Full Stack Developer</h3>
                            </div>
                        </motion.div>

                        {/* Floating Tech Badges */}
                        <motion.div
                            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute -right-8 top-10 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-white shadow-xl"
                        >
                            <span className="text-3xl">⚛️</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
                            className="absolute -left-8 bottom-20 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-white shadow-xl"
                        >
                            <span className="text-3xl">🚀</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
