import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data';

const Services = () => {
    return (
        <section id="services" className="py-12 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-12 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-purple-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block"
                    >
                        Offerings
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Services</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="p-10 bg-[#161b22]/40 backdrop-blur-xl rounded-3xl border border-white/5 hover:border-purple-500/40 transition-all text-center group hover:bg-[#1c222d]/60 hover:shadow-2xl hover:-translate-y-1"
                        >
                            <div className="w-20 h-20 mx-auto bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-8 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 border border-purple-500/20 shadow-xl">
                                <service.icon size={36} />
                            </div>
                            <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-purple-400 transition-colors tracking-tight">{service.title}</h3>
                            <p className="text-slate-400 leading-relaxed font-medium">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
