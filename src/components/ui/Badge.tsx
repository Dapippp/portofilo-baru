import clsx from 'clsx';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'accent' | 'success';
    size?: 'sm' | 'md';
}

export const Badge = ({ children, variant = 'primary', size = 'md' }: BadgeProps) => {
    const variants = {
        primary: 'bg-primary-500/20 text-primary-300 border-primary-500/30',
        secondary: 'bg-dark-700 text-dark-200 border-dark-600',
        accent: 'bg-accent-500/20 text-accent-300 border-accent-500/30',
        success: 'bg-green-500/20 text-green-300 border-green-500/30',
    };

    const sizes = {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1.5 text-sm',
    };

    return (
        <span
            className={clsx(
                'inline-flex items-center rounded-full border font-medium',
                variants[variant],
                sizes[size]
            )}
        >
            {children}
        </span>
    );
};
