import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data';

const Services = () => {
    return (
        <section id="services" className="py-20 bg-white text-gray-900">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Services</h2>
                    <div className="w-16 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="p-8 bg-gray-50 rounded-2xl border border-gray-200 hover:border-purple-300 transition-all text-center group hover:bg-white hover:shadow-lg shadow-sm"
                        >
                            <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-gray-900">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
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
