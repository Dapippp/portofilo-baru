// Type Definitions
export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    category: 'web' | 'mobile' | 'design' | 'other';
    liveUrl?: string;
    githubUrl?: string;
    featured: boolean;
}

export interface Experience {
    id: number;
    title: string;
    company: string;
    location: string;
    period: string;
    description: string[];
    current: boolean;
}

export interface Education {
    id: number;
    degree: string;
    institution: string;
    period: string;
    description?: string;
}

export interface Skill {
    name: string;
    category: 'frontend' | 'backend' | 'design' | 'tools' | 'other';
    icon?: string;
    level?: number;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

// Portfolio Data
export const projects: Project[] = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce platform with payment integration, admin dashboard, and real-time inventory management.',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
        category: 'web',
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
    },
    {
        id: 2,
        title: 'Task Management App',
        description: 'Collaborative task management application with real-time updates, team collaboration, and analytics.',
        image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop',
        technologies: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
        category: 'web',
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
    },
    {
        id: 3,
        title: 'Portfolio Website',
        description: 'Modern portfolio website with smooth animations, dark mode, and responsive design.',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
        technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
        category: 'web',
        githubUrl: 'https://github.com',
        featured: true,
    },
    {
        id: 4,
        title: 'Weather Dashboard',
        description: 'Real-time weather dashboard with forecasts, maps, and weather alerts.',
        image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop',
        technologies: ['Vue.js', 'OpenWeather API', 'Chart.js'],
        category: 'web',
        liveUrl: 'https://example.com',
        featured: false,
    },
    {
        id: 5,
        title: 'Social Media App',
        description: 'Social networking platform with posts, stories, messaging, and notifications.',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
        technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.io'],
        category: 'mobile',
        featured: false,
    },
    {
        id: 6,
        title: 'Design System',
        description: 'Comprehensive design system with reusable components and documentation.',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
        technologies: ['Figma', 'Storybook', 'React', 'CSS'],
        category: 'design',
        featured: false,
    },
];

export const experiences: Experience[] = [
    {
        id: 1,
        title: 'Junior Full Stack Developer',
        company: 'Freelance',
        location: 'Indonesia',
        period: '2024 - Present',
        current: true,
        description: [
            'Membangun aplikasi web modern menggunakan React dan Node.js',
            'Mengembangkan REST API dan integrasi database',
            'Berkolaborasi dengan klien untuk memahami kebutuhan project',
            'Terus belajar best practices dan teknologi web terbaru',
        ],
    },
];

export const education: Education[] = [
    {
        id: 1,
        degree: 'Web Development Bootcamp',
        institution: 'Online Learning Platform',
        period: '2023 - 2024',
        description: 'Mempelajari full-stack web development dengan fokus pada React, Node.js, dan database modern.',
    },
    {
        id: 2,
        degree: 'Self-Taught Developer',
        institution: 'Various Online Resources',
        period: '2023 - Present',
        description: 'Terus belajar melalui dokumentasi, tutorial, dan project praktis.',
    },
];

export const skills: Skill[] = [
    // Frontend
    { name: 'React', category: 'frontend', level: 70 },
    { name: 'TypeScript', category: 'frontend', level: 60 },
    { name: 'Next.js', category: 'frontend', level: 55 },
    { name: 'Vue.js', category: 'frontend', level: 50 },
    { name: 'Tailwind CSS', category: 'frontend', level: 75 },
    { name: 'HTML/CSS', category: 'frontend', level: 85 },
    { name: 'JavaScript', category: 'frontend', level: 80 },

    // Backend
    { name: 'Node.js', category: 'backend', level: 70 },
    { name: 'Express', category: 'backend', level: 65 },
    { name: 'Python', category: 'backend', level: 55 },
    { name: 'PostgreSQL', category: 'backend', level: 60 },
    { name: 'MongoDB', category: 'backend', level: 65 },
    { name: 'REST API', category: 'backend', level: 70 },

    // Tools
    { name: 'Git', category: 'tools', level: 75 },
    { name: 'Docker', category: 'tools', level: 50 },
    { name: 'VS Code', category: 'tools', level: 85 },
    { name: 'Postman', category: 'tools', level: 70 },
    { name: 'Figma', category: 'design', level: 60 },
];

export const socialLinks: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com/dapip', icon: 'FaGithub' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/davif-adi-prayogo', icon: 'FaLinkedin' },
    { name: 'Instagram', url: 'https://instagram.com/dapip', icon: 'FaInstagram' },
    { name: 'Email', url: 'mailto:davifadi45@gmail.com', icon: 'FaEnvelope' },
];

export const personalInfo = {
    name: 'Davif Adi Prayogo',
    title: 'Junior Full Stack Developer',
    tagline: 'Passionate about building modern web applications',
    bio: 'Halo! Saya Davif Adi Prayogo, bisa dipanggil Dapip. Saya adalah seorang Junior Full Stack Developer yang passionate dalam membangun aplikasi web modern. Terus belajar dan berkembang dalam teknologi React, Node.js, dan berbagai framework modern lainnya. Saya senang mengubah ide-ide kompleks menjadi solusi yang sederhana dan intuitif.',
    email: 'davifadi45@gmail.com',
    location: 'Indonesia',
    availability: 'Terbuka untuk proyek freelance dan peluang kerja',
};
