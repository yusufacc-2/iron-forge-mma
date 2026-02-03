import { ReactNode } from 'react';
import styles from './card.module.css';

interface CardProps {
    children: ReactNode;
    className?: string;
    variant?: 'solid' | 'glass' | 'outline';
}

export default function Card({
    children,
    className = '',
    variant = 'solid'
}: CardProps) {
    return (
        <div className={`${styles.card} ${styles[variant]} ${className}`}>
            {children}
        </div>
    );
}
