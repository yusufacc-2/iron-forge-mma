import Link from 'next/link';
import styles from './header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContainer}`}>
                <Link href="/" className={styles.logo}>
                    IRON FORGE <span className={styles.highlight}>MMA</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/classes" className={styles.link}>Classes</Link>
                    <Link href="/location" className={styles.link}>Location</Link>
                    <Link href="/shop" className={styles.link}>Shop</Link>
                    <Link href="/contact" className={styles.link}>Contact</Link>
                </nav>

                <div className={styles.actions}>
                    <Link href="/shop/cart" className={styles.cartIcon}>
                        Cart (0)
                    </Link>
                    <Link href="/join" className={styles.ctaButton}>
                        Join Now
                    </Link>
                </div>
            </div>
        </header>
    );
}
