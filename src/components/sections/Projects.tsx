import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { projects } from '../../data/portfolio';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const categories = ['all', 'web', 'mobile', 'design', 'other'] as const;

export const Projects = () => {
    const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('all');

    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="projects" className="relative py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-dark-400 text-lg md:text-xl max-w-2xl mx-auto">
                        A showcase of my recent work and personal projects
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={activeCategory === category ? 'primary' : 'secondary'}
                            size="sm"
                            onClick={() => setActiveCategory(category)}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </Button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col group overflow-hidden">
                                {/* Project Image */}
                                <div className="relative h-48 mb-4 -m-6 mb-6 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                    {/* Featured Badge */}
                                    {project.featured && (
                                        <div className="absolute top-4 right-4">
                                            <Badge variant="accent">Featured</Badge>
                                        </div>
                                    )}
                                </div>

                                {/* Project Info */}
                                <div className="flex-1 flex flex-col">
                                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-dark-400 mb-4 flex-1 line-clamp-3">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <Badge key={tech} variant="primary" size="sm">
                                                {tech}
                                            </Badge>
                                        ))}
                                        {project.technologies.length > 4 && (
                                            <Badge variant="secondary" size="sm">
                                                +{project.technologies.length - 4}
                                            </Badge>
                                        )}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3 mt-auto">
                                        {project.liveUrl && (
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                icon={<FaExternalLinkAlt />}
                                                onClick={() => window.open(project.liveUrl, '_blank')}
                                                className="flex-1"
                                            >
                                                Live Demo
                                            </Button>
                                        )}
                                        {project.githubUrl && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                icon={<FaGithub />}
                                                onClick={() => window.open(project.githubUrl, '_blank')}
                                                className={project.liveUrl ? '' : 'flex-1'}
                                            >
                                                {project.liveUrl ? '' : 'Code'}
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* No Results */}
                {filteredProjects.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-dark-400 text-xl">No projects found in this category.</p>
                    </motion.div>
                )}
            </div>
        </section>
    );
};
