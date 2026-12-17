import { NavLink } from 'react-router';
import styles from './Navbar.module.scss';

const getLinkClass = ({ isActive }: { isActive: boolean }) => isActive ? `${styles.link} ${styles.active}` : styles.link;

export function Navbar() {
    return (
        <nav className={styles.navbar}>
            <NavLink to="/" end className={getLinkClass}>
                Home
            </NavLink>
            <NavLink to="/todos" className={getLinkClass}>
                Todos
            </NavLink>
            <NavLink to="/users" className={getLinkClass}>
                Users
            </NavLink>
        </nav>
    );
}
