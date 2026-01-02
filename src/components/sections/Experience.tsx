import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { experiences, education } from '../../data/portfolio';
import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';

export const Experience = () => {
    return (
        <section id="experience" className="relative py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                    <p className="text-dark-400 text-lg md:text-xl max-w-2xl mx-auto">
                        Professional experience and educational background
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Work Experience */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-8"
                        >
                            <FaBriefcase className="text-3xl text-primary-400" />
                            <h3 className="text-2xl md:text-3xl font-bold font-display">
                                Work Experience
                            </h3>
                        </motion.div>

                        <div className="space-y-6">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="relative">
                                        {/* Timeline Dot */}
                                        <div className="absolute -left-[42px] top-6 hidden lg:block">
                                            <div className="w-4 h-4 rounded-full bg-primary-500 border-4 border-dark-900" />
                                        </div>

                                        {/* Current Badge */}
                                        {exp.current && (
                                            <div className="mb-3">
                                                <Badge variant="success" size="sm">Current</Badge>
                                            </div>
                                        )}

                                        {/* Title & Company */}
                                        <h4 className="text-xl font-bold text-white mb-2">
                                            {exp.title}
                                        </h4>
                                        <div className="flex flex-wrap items-center gap-3 text-dark-400 mb-3">
                                            <span className="font-semibold text-primary-400">{exp.company}</span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1">
                                                <FaMapMarkerAlt className="text-sm" />
                                                {exp.location}
                                            </span>
                                            <span>•</span>
                                            <span>{exp.period}</span>
                                        </div>

                                        {/* Description */}
                                        <ul className="space-y-2">
                                            {exp.description.map((item, i) => (
                                                <li key={i} className="text-dark-300 flex items-start gap-2">
                                                    <span className="text-primary-400 mt-1.5">▹</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Timeline Line */}
                        <div className="hidden lg:block absolute left-[21px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />
                    </div>

                    {/* Education */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-8"
                        >
                            <FaGraduationCap className="text-3xl text-accent-400" />
                            <h3 className="text-2xl md:text-3xl font-bold font-display">
                                Education
                            </h3>
                        </motion.div>

                        <div className="space-y-6">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={edu.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 + 0.2 }}
                                >
                                    <Card>
                                        <h4 className="text-xl font-bold text-white mb-2">
                                            {edu.degree}
                                        </h4>
                                        <div className="flex flex-wrap items-center gap-3 text-dark-400 mb-3">
                                            <span className="font-semibold text-accent-400">{edu.institution}</span>
                                            <span>•</span>
                                            <span>{edu.period}</span>
                                        </div>
                                        {edu.description && (
                                            <p className="text-dark-300">{edu.description}</p>
                                        )}
                                    </Card>
                                </motion.div>
                            ))}

                            {/* Certifications Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                <Card>
                                    <h4 className="text-xl font-bold text-white mb-4">
                                        Certifications & Awards
                                    </h4>
                                    <div className="space-y-3">
                                        {[
                                            'AWS Certified Solutions Architect',
                                            'Google Cloud Professional',
                                            'Meta Front-End Developer',
                                        ].map((cert, index) => (
                                            <div key={index} className="flex items-start gap-2 text-dark-300">
                                                <span className="text-accent-400 mt-1">✓</span>
                                                <span>{cert}</span>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
