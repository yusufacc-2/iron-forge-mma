import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import styles from './contact.module.css';

export default function ContactPage() {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Contact Us</h1>
                    <p className={styles.subtitle}>Start your journey today</p>
                </div>
            </div>

            <Section>
                <div className={styles.formContainer}>
                    <form className={styles.form}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="Your Name" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="Your Email" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows={5} placeholder="How can we help you?"></textarea>
                        </div>

                        <Button size="lg" fullWidth>Send Message</Button>
                    </form>
                </div>
            </Section>
        </main>
    );
}
