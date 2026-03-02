import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { contact } from '../data';

const Contact = () => {
    const form = React.useRef();
    const [isSending, setIsSending] = React.useState(false);
    const [submitStatus, setSubmitStatus] = React.useState(null); // 'success' | 'error' | null

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setSubmitStatus(null);

        // ⚠️ IMPORTANT: Replace these with your actual EmailJS credentials
        const SERVICE_ID = 'service_5q1oi6i';
        const TEMPLATE_ID = 'template_0mo7f68';
        const PUBLIC_KEY = 'YTS3qOXPULtj21jW0';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                setSubmitStatus('success');
                setIsSending(false);
                form.current.reset();
                setTimeout(() => setSubmitStatus(null), 5000);
            }, (error) => {
                console.error(error.text);
                setSubmitStatus('error');
                setIsSending(false);
            });
    };

    return (
        <section id="contact" className="py-12 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-12 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-purple-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block"
                    >
                        Communication
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Get In Touch</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Let's Talk About Your Project</h3>
                            <p className="text-slate-400 leading-relaxed text-lg font-medium">
                                I'm available for freelance work and open to new opportunities. If you have a project in mind or just want to say hi, feel free to reach out!
                            </p>
                        </div>

                        <div className="space-y-8">
                            {[
                                { icon: Mail, label: 'Email', value: contact.email },
                                { icon: Phone, label: 'Phone', value: contact.phone },
                                { icon: MapPin, label: 'Location', value: contact.address }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-6 group"
                                >
                                    <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-400 border border-purple-500/20 group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600 transition-all duration-300 shadow-xl">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1 opacity-50">{item.label}</h4>
                                        <p className="text-slate-300 font-bold group-hover:text-purple-400 transition-colors">{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="bg-[#161b22]/40 backdrop-blur-3xl p-8 md:p-10 rounded-3xl border border-white/5 shadow-3xl"
                    >
                        <form ref={form} onSubmit={sendEmail} className="space-y-8">
                            <div className="grid sm:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label htmlFor="user_name" className="block text-xs font-black uppercase tracking-widest text-purple-500/70 ml-1">Name</label>
                                    <input
                                        type="text"
                                        name="user_name"
                                        required
                                        className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-purple-500/50 text-white placeholder-slate-500 transition-all font-medium"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="user_email" className="block text-xs font-black uppercase tracking-widest text-purple-500/70 ml-1">Email</label>
                                    <input
                                        type="email"
                                        name="user_email"
                                        required
                                        className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-purple-500/50 text-white placeholder-slate-500 transition-all font-medium"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="block text-xs font-black uppercase tracking-widest text-purple-500/70 ml-1">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-purple-500/50 text-white placeholder-slate-500 transition-all resize-none font-medium"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            {/* Status Messages */}
                            <AnimatePresence>
                                {submitStatus === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-green-500/10 text-green-400 rounded-2xl border border-green-500/20 text-sm font-bold text-center"
                                    >
                                        Message sent! I'll get back to you shortly.
                                    </motion.div>
                                )}
                                {submitStatus === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-red-500/10 text-red-400 rounded-2xl border border-red-500/20 text-sm font-bold text-center"
                                    >
                                        Something went wrong. Please try again later.
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={isSending}
                                className={`w-full py-4 font-bold rounded-2xl transition-all flex items-center justify-center gap-3 group shadow-2xl ${isSending
                                    ? 'bg-purple-900/50 cursor-not-allowed text-white/50'
                                    : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white'
                                    }`}
                            >
                                {isSending ? 'Sending Message...' : 'Send Message'}
                                {!isSending && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
