import Link from 'next/link';
import styles from './footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.branding}>
                    <h2 className={styles.logo}>IRON FORGE MMA</h2>
                    <p className={styles.tagline}>Forging Champions Since 2024</p>
                </div>

                <div className={styles.links}>
                    <div className={styles.column}>
                        <h3>Gym</h3>
                        <Link href="/classes">Classes</Link>
                        <Link href="/trainers">Trainers</Link>
                        <Link href="/schedule">Schedule</Link>
                    </div>
                    <div className={styles.column}>
                        <h3>Shop</h3>
                        <Link href="/shop/apparel">Apparel</Link>
                        <Link href="/shop/gear">Gear</Link>
                        <Link href="/shop/accessories">Accessories</Link>
                    </div>
                    <div className={styles.column}>
                        <h3>Info</h3>
                        <Link href="/location">Location</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/faq">FAQ</Link>
                    </div>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} Iron Forge MMA. All rights reserved.</p>
            </div>
        </footer>
    );
}
