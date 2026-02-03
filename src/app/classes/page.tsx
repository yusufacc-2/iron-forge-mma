import Section from '@/components/ui/Section';
import styles from './classes.module.css';

export default function ClassesPage() {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Weekly Schedule</h1>
                    <p className={styles.subtitle}>Consistency is key to mastery</p>
                </div>
            </div>

            <Section>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Mon</th>
                                <th>Tue</th>
                                <th>Wed</th>
                                <th>Thu</th>
                                <th>Fri</th>
                                <th>Sat</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={styles.time}>07:00 AM</td>
                                <td>Muay Thai</td>
                                <td>BJJ (Gi)</td>
                                <td>Muay Thai</td>
                                <td>BJJ (Gi)</td>
                                <td>Muay Thai</td>
                                <td>Open Mat</td>
                            </tr>
                            <tr>
                                <td className={styles.time}>12:00 PM</td>
                                <td>Boxing</td>
                                <td>Wrestling</td>
                                <td>Boxing</td>
                                <td>Wrestling</td>
                                <td>Boxing</td>
                                <td>-</td>
                            </tr>
                            <tr>
                                <td className={styles.time}>06:00 PM</td>
                                <td>BJJ (No-Gi)</td>
                                <td>MMA Striking</td>
                                <td>BJJ (No-Gi)</td>
                                <td>MMA Striking</td>
                                <td>Sparring</td>
                                <td>-</td>
                            </tr>
                            <tr>
                                <td className={styles.time}>07:30 PM</td>
                                <td>Advanced MMA</td>
                                <td>Conditioning</td>
                                <td>Advanced MMA</td>
                                <td>Conditioning</td>
                                <td>-</td>
                                <td>-</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Section>
        </main>
    );
}
