import Section from '../ui/Section';
import Button from '../ui/Button';
import styles from './about.module.css';

export default function About() {
    return (
        <Section className={styles.about}>
            <div className={styles.grid}>
                <div className={styles.content}>
                    <h2 className={styles.title}>
                        More Than Just <br /> <span className={styles.highlight}>A Gym</span>
                    </h2>
                    <p className={styles.text}>
                        Iron Forge MMA is where discipline meets technique. Founded by world-class champions, we provide an environment that pushes you to your absolute limit and beyond.
                    </p>
                    <p className={styles.text}>
                        Whether you are a professional fighter or just starting your journey, our state-of-the-art facility and expert coaches are here to help you achieve your goals.
                    </p>
                    <Button variant="outline" className={styles.cta}>Read Our Story</Button>
                </div>

                <div className={styles.visual}>
                    <div className={styles.imagePlaceholder}>
                        {/* Visuals will be replaced with real images */}
                    </div>
                    <div className={styles.statBox}>
                        <span className={styles.statNumber}>15+</span>
                        <span className={styles.statLabel}>Pro Coaches</span>
                    </div>
                </div>
            </div>
        </Section>
    );
}
