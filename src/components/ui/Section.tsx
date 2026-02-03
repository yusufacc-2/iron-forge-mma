import { ReactNode } from 'react';
import styles from './section.module.css';

interface SectionProps {
    id?: string;
    className?: string;
    children: ReactNode;
    container?: boolean;
}

export default function Section({
    id,
    className = '',
    children,
    container = true
}: SectionProps) {
    return (
        <section id={id} className={`${styles.section} ${className}`}>
            {container ? (
                <div className="container">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
}
