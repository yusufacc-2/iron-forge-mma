import Section from '../ui/Section';
import Card from '../ui/Card';
import styles from './features.module.css';

const features = [
    {
        title: "Expert Coaching",
        desc: "Train with current and former professional fighters."
    },
    {
        title: "Premium Gear",
        desc: "Exclusive access to top-tier equipment and apparel."
    },
    {
        title: "Modern Facility",
        desc: "Clean, spacious, and equipped for high-performance training."
    },
    {
        title: "Community",
        desc: "Join a brotherhood of dedicated martial artists."
    }
];

export default function Features() {
    return (
        <Section className={styles.features}>
            <div className={styles.header}>
                <h2 className={styles.sectionTitle}>Why Choose Us</h2>
                <p className={styles.sectionDesc}>We provide everything you need to become the best version of yourself.</p>
            </div>

            <div className={styles.grid}>
                {features.map((f, i) => (
                    <Card key={i} variant="glass" className={styles.featureCard}>
                        <h3 className={styles.cardTitle}>{f.title}</h3>
                        <p className={styles.cardDesc}>{f.desc}</p>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
