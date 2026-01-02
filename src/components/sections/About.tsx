import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { skills, personalInfo } from '../../data/portfolio';
import {
    FaReact, FaNodeJs, FaPython, FaDatabase, FaGitAlt,
    FaDocker, FaAws, FaFigma
} from 'react-icons/fa';
import {
    SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql,
    SiNextdotjs, SiExpress
} from 'react-icons/si';

const iconMap: Record<string, any> = {
    'React': FaReact,
    'TypeScript': SiTypescript,
    'Next.js': SiNextdotjs,
    'Tailwind CSS': SiTailwindcss,
    'Node.js': FaNodeJs,
    'Express': SiExpress,
    'Python': FaPython,
    'MongoDB': SiMongodb,
    'PostgreSQL': SiPostgresql,
    'Git': FaGitAlt,
    'Docker': FaDocker,
    'AWS': FaAws,
    'Figma': FaFigma,
};

const categoryColors: Record<string, string> = {
    frontend: 'primary',
    backend: 'accent',
    design: 'success',
    tools: 'secondary',
    other: 'secondary',
};

export const About = () => {
    const skillsByCategory = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    return (
        <section id="about" className="relative py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="text-dark-400 text-lg md:text-xl max-w-2xl mx-auto">
                        Get to know more about my background, skills, and what drives me
                    </p>
                </motion.div>

                {/* About Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Bio Card */}
                    <Card className="h-full">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 gradient-text font-display">
                            Who I Am
                        </h3>
                        <p className="text-dark-300 leading-relaxed mb-4">
                            {personalInfo.bio}
                        </p>
                        <div className="space-y-3 mt-6">
                            <div className="flex items-start gap-3">
                                <span className="text-primary-400 font-semibold min-w-[100px]">Location:</span>
                                <span className="text-dark-300">{personalInfo.location}</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primary-400 font-semibold min-w-[100px]">Email:</span>
                                <a href={`mailto:${personalInfo.email}`} className="text-dark-300 hover:text-primary-400 transition-colors">
                                    {personalInfo.email}
                                </a>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primary-400 font-semibold min-w-[100px]">Status:</span>
                                <span className="text-green-400">{personalInfo.availability}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-6">
                        {[
                            { label: 'Years Experience', value: '5+' },
                            { label: 'Projects Completed', value: '50+' },
                            { label: 'Technologies', value: '20+' },
                            { label: 'Happy Clients', value: '30+' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="text-center h-full flex flex-col justify-center">
                                    <div className="text-4xl md:text-5xl font-bold gradient-text mb-2 font-display">
                                        {stat.value}
                                    </div>
                                    <div className="text-dark-400 text-sm">{stat.label}</div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Skills Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-3xl md:text-4xl font-bold mb-10 text-center font-display">
                        <span className="gradient-text">Skills & Technologies</span>
                    </h3>

                    <div className="space-y-10">
                        {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                            <div key={category}>
                                <h4 className="text-xl font-semibold text-white capitalize mb-6 flex items-center gap-2">
                                    <span className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" />
                                    {category}
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {categorySkills.map((skill, index) => {
                                        const Icon = iconMap[skill.name];
                                        return (
                                            <motion.div
                                                key={skill.name}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.05 }}
                                            >
                                                <Card className="text-center group cursor-pointer">
                                                    <div className="flex flex-col items-center gap-3">
                                                        {Icon && (
                                                            <Icon className="text-4xl text-primary-400 group-hover:text-accent-400 transition-colors" />
                                                        )}
                                                        <span className="text-dark-200 font-medium">{skill.name}</span>
                                                        {skill.level && (
                                                            <div className="w-full bg-dark-700 rounded-full h-2">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    whileInView={{ width: `${skill.level}%` }}
                                                                    viewport={{ once: true }}
                                                                    transition={{ duration: 1, delay: 0.2 }}
                                                                    className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                                                </Card>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
