import { Link } from 'react-router';
import styles from './NotFound.module.scss';

export function NotFound() {
    return (
        <section className={styles.container}>
            <h1 className={styles.code}>404</h1>
            <p className={styles.text}>Page not found</p>
            <Link to="/" className={styles.link}>
                Return to main page
            </Link>
        </section>
    );
}