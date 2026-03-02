import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Services', to: 'services' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'pt-4' : 'pt-8'}`}>
            <div className="container mx-auto px-6">
                <div className={`max-w-5xl mx-auto transition-all duration-500 rounded-3xl md:rounded-[2rem] flex items-center justify-between px-8 md:px-12 py-4 ${isScrolled
                    ? 'bg-[#161b22]/40 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                    : 'bg-transparent border-transparent'
                    }`}>
                    <Link
                        to="home"
                        smooth={true}
                        duration={500}
                        spy={true}
                        offset={-70}
                        activeClass="active-nav-link"
                        className="text-2xl font-black text-white cursor-pointer tracking-tighter group flex gap-1 relative nav-link-hover pb-2"
                    >
                        Sangeetha
                        <span className="text-purple-500 group-hover:rotate-12 transition-transform inline-block">.</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                spy={true}
                                activeClass="active-nav-link"
                                className="relative text-slate-400 hover:text-white transition-all cursor-pointer text-[10px] font-black uppercase tracking-[0.3em] py-1 nav-link-hover"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-3 text-white bg-white/5 hover:bg-white/10 rounded-2xl transition-all active:scale-95 border border-white/5"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="md:hidden absolute top-full left-0 w-full px-6 pt-4"
                    >
                        <div className="bg-[#161b22]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-3xl p-8 space-y-8 flex flex-col items-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-70}
                                    onClick={() => setIsOpen(false)}
                                    className="text-slate-300 hover:text-purple-400 text-xl font-bold uppercase tracking-[0.2em] transition-all active:scale-95"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx="true">{`
                .active-nav-link {
                    color: white !important;
                }
                .active-nav-link::after {
                    width: 100% !important;
                    opacity: 1 !important;
                }
                .nav-link-hover::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(90deg, #a855f7, #ec4899);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    opacity: 0;
                    border-radius: 2px;
                }
                .nav-link-hover:hover::after {
                    width: 100%;
                    opacity: 1;
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
