import React from 'react';
import { motion } from 'framer-motion';
import { aboutMe } from '../data';

const About = () => {
    return (
        <section id="about" className="py-20 bg-gray-50 text-gray-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-4 inline-block">
                            About Me
                        </h2>
                        <div className="w-16 h-1 bg-purple-500 mx-auto rounded-full"></div>
                    </div>

                    <p className="text-lg text-gray-600 leading-relaxed mb-12 text-center">
                        {aboutMe.summary}
                    </p>

                    <h3 className="text-2xl font-bold mb-8 text-center md:text-left">Education</h3>
                    <div className="space-y-8">
                        {aboutMe.education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white rounded-xl border border-gray-200 hover:border-purple-300 transition-colors shadow-sm hover:shadow-md"
                            >
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                                    <p className="text-purple-600 font-medium">{edu.institution}</p>
                                </div>
                                <div className="mt-2 md:mt-0 text-right">
                                    <span className="block text-gray-500 text-sm">{edu.year}</span>
                                    <span className="block text-gray-700 font-medium">{edu.grade}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
