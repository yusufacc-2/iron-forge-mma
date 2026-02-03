import Section from '@/components/ui/Section';
import styles from './location.module.css';

export default function LocationPage() {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Find Us</h1>
                    <p className={styles.subtitle}>Visit our world-class training facility</p>
                </div>
            </div>

            <Section>
                <div className={styles.grid}>
                    <div className={styles.info}>
                        <div className={styles.infoBlock}>
                            <h3>Address</h3>
                            <p>123 Iron Street</p>
                            <p>Forge District, NY 10012</p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3>Contact</h3>
                            <p>info@ironforgemma_example.com</p>
                            <p>(555) 123-4567</p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3>Opening Hours</h3>
                            <div className={styles.hourRow}><span>Mon - Fri:</span> <span>6:00 AM - 10:00 PM</span></div>
                            <div className={styles.hourRow}><span>Saturday:</span> <span>8:00 AM - 8:00 PM</span></div>
                            <div className={styles.hourRow}><span>Sunday:</span> <span>Closed</span></div>
                        </div>
                    </div>

                    <div className={styles.mapContainer}>
                        {/* Placeholder for Map - In real app use Google Maps Embed */}
                        <div className={styles.mapPlaceholder}>
                            <span>Map Integration</span>
                        </div>
                    </div>
                </div>
            </Section>
        </main>
    );
}
