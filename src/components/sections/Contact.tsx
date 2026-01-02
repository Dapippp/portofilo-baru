import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ContactFormData } from '../../data/portfolio';
import { FaPaperPlane, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';

export const Contact = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: 'Davif Adi Prayogo',
        email: 'davifadi45@gmail.com',
        subject: 'Halo Saya Davif Adi Prayogo bisa di panggil dapip ',
        message: 'Halo saya dapip ingin mengetahui portofolio anda',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setSubmitStatus('success');
            setIsSubmitting(false);
            setFormData({ name: 'dapip', email: 'davifadi45@gmail.com', subject: 'Halo Saya dapip', message: 'Halo saya dapip ingin mengetahui portofolio anda' });

            setTimeout(() => setSubmitStatus('idle'), 5000);
        }, 1500);
    };

    return (
        <section id="contact" className="relative py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-dark-400 text-lg md:text-xl max-w-2xl mx-auto">
                        Have a project in mind or want to collaborate? I'd love to hear from you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card>
                                <h3 className="text-2xl font-bold mb-6 gradient-text font-display">
                                    Contact Information
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-lg glass text-primary-400">
                                            <FaEnvelope size={20} />
                                        </div>
                                        <div>
                                            <p className="text-dark-400 text-sm mb-1">Email</p>
                                            <a
                                                href={`mailto:${personalInfo.email}`}
                                                className="text-white hover:text-primary-400 transition-colors"
                                            >
                                                {personalInfo.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-lg glass text-accent-400">
                                            <FaMapMarkerAlt size={20} />
                                        </div>
                                        <div>
                                            <p className="text-dark-400 text-sm mb-1">Location</p>
                                            <p className="text-white">{personalInfo.location}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-lg glass text-green-400">
                                            <FaPhone size={20} />
                                        </div>
                                        <div>
                                            <p className="text-dark-400 text-sm mb-1">Availability</p>
                                            <p className="text-white">{personalInfo.availability}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>

                        {/* Quick Links */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <Card>
                                <h4 className="text-lg font-semibold mb-4 text-white">Response Time</h4>
                                <p className="text-dark-300 text-sm">
                                    I typically respond to emails within 24-48 hours. For urgent matters,
                                    please mention "URGENT" in the subject line.
                                </p>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <Card>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg glass border border-dark-600 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white placeholder-dark-500 transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg glass border border-dark-600 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white placeholder-dark-500 transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                {/* Subject */}
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-dark-300 mb-2">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg glass border border-dark-600 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white placeholder-dark-500 transition-all"
                                        placeholder="Project Inquiry"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-4 py-3 rounded-lg glass border border-dark-600 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white placeholder-dark-500 resize-none transition-all"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="flex items-center gap-4">
                                    <Button
                                        type="submit"
                                        size="lg"
                                        icon={<FaPaperPlane />}
                                        disabled={isSubmitting}
                                        className="flex-1 md:flex-initial"
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </Button>

                                    {/* Status Message */}
                                    {submitStatus === 'success' && (
                                        <motion.p
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-green-400 text-sm"
                                        >
                                            ✓ Message sent successfully!
                                        </motion.p>
                                    )}
                                    {submitStatus === 'error' && (
                                        <motion.p
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-red-400 text-sm"
                                        >
                                            ✗ Failed to send message. Please try again.
                                        </motion.p>
                                    )}
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
