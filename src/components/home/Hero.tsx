import Button from '../ui/Button';
import styles from './hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay} />
            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>
                    Forge Your <br />
                    <span className={styles.highlight}>Legacy</span>
                </h1>
                <p className={styles.subtitle}>
                    Elite MMA Training / Professional Coaching / Premium Equipment
                </p>
                <div className={styles.actions}>
                    <Button size="lg">Start Training</Button>
                    <Button variant="outline" size="lg">View Schedule</Button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className={styles.scrollDown}>
                <span>Scroll</span>
                <div className={styles.line} />
            </div>
        </section>
    );
}
