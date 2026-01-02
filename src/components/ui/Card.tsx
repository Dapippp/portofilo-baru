import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    glass?: boolean;
}

export const Card = ({ children, className, hover = true, glass = true }: CardProps) => {
    const baseStyles = 'rounded-xl p-6';
    const glassStyles = glass ? 'glass-card' : 'bg-dark-800 border border-dark-700';
    const hoverStyles = hover ? 'hover:scale-[1.02] hover:shadow-xl hover:shadow-primary-500/10' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={clsx(baseStyles, glassStyles, hoverStyles, 'transition-all duration-300', className)}
        >
            {children}
        </motion.div>
    );
};
