import React from 'react';
import { personalDetails } from '../data';

const Footer = () => {
    return (
        <footer className="py-8 bg-white text-center text-gray-600 border-t border-gray-100">
            <div className="container mx-auto px-6">
                <p className="mb-4">
                    &copy; {new Date().getFullYear()} {personalDetails.name}. All rights reserved.
                </p>
                <div className="flex justify-center gap-6">
                    {personalDetails.social.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-2xl hover:text-purple-600 transition-colors"
                        >
                            <social.icon size={20} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
