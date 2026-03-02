import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
    const orderedProjects = [...projects].reverse();

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <section id="projects" className="py-12 relative overflow-hidden bg-[#0a0b14]/50">
            {/* Section Decor */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-12 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-purple-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block"
                    >
                        Portfolio
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-white tracking-tight">Featured Projects</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                </div>
                <div className="relative mt-20">
                    {/* Horizontal Route Line - Background Pulse */}
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-pink-500/0 -translate-y-1/2 z-0 hidden lg:block animate-pulse"></div>

                    {/* Horizontal Scroll Layout */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex overflow-x-auto pb-20 pt-10 px-10 space-x-0 scrollbar-hide snap-x snap-mandatory items-start min-h-[600px]"
                    >
                        {orderedProjects.map((project, index) => {
                            const isLast = index === orderedProjects.length - 1;
                            const ProjectIcon = project.icon || Folder;

                            return (
                                <div key={index} className="flex-shrink-0 w-[400px] flex flex-col items-center relative snap-center">
                                    {/* Numbered Step */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                        className="absolute -top-12 left-1/2 -translate-x-1/2"
                                    >
                                        <span className="text-sm font-black text-purple-500/50">{index + 1}</span>
                                    </motion.div>

                                    {/* Circular Node - Floating & Hover Animation */}
                                    <motion.div
                                        animate={{
                                            y: [0, -10, 0],
                                            transition: {
                                                duration: 4,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: index * 0.5
                                            }
                                        }}
                                        whileHover={{
                                            scale: 1.15,
                                            rotate: [0, -5, 5, 0],
                                            transition: { duration: 0.4 }
                                        }}
                                        className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#161b22]/60 backdrop-blur-3xl border border-white/10 flex items-center justify-center z-20 shadow-2xl group transition-all duration-500 hover:border-purple-500/80 cursor-pointer"
                                    >
                                        <motion.div
                                            whileHover={{ scale: 1.2, color: "#fff" }}
                                            className="text-purple-400 group-hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.8)] transition-all duration-500"
                                        >
                                            <ProjectIcon size={48} />
                                        </motion.div>

                                        {/* Outer Ring Glow - Pulsing */}
                                        <motion.div
                                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                            className="absolute inset-0 rounded-full bg-purple-500/10 blur-2xl group-hover:bg-purple-500/20 transition-all duration-500"
                                        ></motion.div>
                                    </motion.div>

                                    {/* Curved Dashed Connector (SVG) - Path Drawing */}
                                    {!isLast && (
                                        <div className="absolute left-1/2 top-1/2 w-full h-20 -translate-y-1/2 pointer-events-none z-10 hidden lg:block">
                                            <svg viewBox="0 0 400 100" className="w-full h-full">
                                                <motion.path
                                                    d="M 50 50 Q 200 100 350 50"
                                                    fill="none"
                                                    stroke="url(#gradient)"
                                                    strokeWidth="2.5"
                                                    strokeDasharray="10,10"
                                                    initial={{ pathLength: 0, opacity: 0 }}
                                                    whileInView={{ pathLength: 1, opacity: 0.4 }}
                                                    transition={{ duration: 1.5, delay: index * 0.3, ease: "easeInOut" }}
                                                    viewport={{ once: true }}
                                                />
                                                <defs>
                                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                        <stop offset="0%" stopColor="#a855f7" />
                                                        <stop offset="100%" stopColor="#ec4899" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                        </div>
                                    )}

                                    {/* Project Content Below Circle - Staggered Entry */}
                                    <motion.div
                                        variants={itemVariants}
                                        className="mt-12 text-center max-w-[300px]"
                                    >
                                        <motion.h3
                                            whileHover={{ x: 5 }}
                                            className="text-xl font-black text-white mb-2 tracking-tight group-hover:text-purple-400 transition-colors cursor-default"
                                        >
                                            {project.title}
                                        </motion.h3>
                                        <p className="text-slate-400 text-xs leading-relaxed mb-6 line-clamp-3 px-2">
                                            {project.description.solution}
                                        </p>

                                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                                            {project.tech.map((tech) => (
                                                <motion.span
                                                    key={tech}
                                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(168, 85, 247, 0.2)" }}
                                                    className="text-[8px] uppercase tracking-widest font-black text-purple-300 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 cursor-default"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>

                                        <div className="flex justify-center gap-3">
                                            {project.github && (
                                                <motion.a
                                                    whileHover={{ y: -5, scale: 1.1 }}
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2.5 bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all border border-white/5 hover:bg-purple-500/20"
                                                >
                                                    <Github size={18} />
                                                </motion.a>
                                            )}
                                            {project.link && (
                                                <motion.a
                                                    whileHover={{ y: -5, scale: 1.1 }}
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2.5 bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all border border-white/5 hover:bg-pink-500/20"
                                                >
                                                    <ExternalLink size={18} />
                                                </motion.a>
                                            )}
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>

            <style jsx="true">{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section >
    );
};

export default Projects;
