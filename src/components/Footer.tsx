import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const socialLinks = [
    { icon: FaGithub, url: 'https://github.com', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: FaEnvelope, url: 'mailto:hello@example.com', label: 'Email' },
];

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-12 glass-card border-t border-dark-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold gradient-text font-display mb-2">
                            Portfolio
                        </h3>
                        <p className="text-dark-400 text-sm">
                            Building exceptional digital experiences
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center">
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <div className="flex flex-wrap justify-center gap-4">
                            {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="text-center md:text-right">
                        <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
                        <div className="flex justify-center md:justify-end gap-4">
                            {socialLinks.map(({ icon: Icon, url, label }) => (
                                <motion.a
                                    key={label}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="p-3 rounded-lg glass hover:glass-strong transition-all text-dark-300 hover:text-primary-400"
                                    aria-label={label}
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-dark-700 text-center">
                    <p className="text-dark-400 text-sm flex items-center justify-center gap-2">
                        © {currentYear} Portfolio Premium. Made with{' '}
                        <FaHeart className="text-red-500 animate-pulse" /> using React & TypeScript
                    </p>
                </div>
            </div>
        </footer>
    );
};
