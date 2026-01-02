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
