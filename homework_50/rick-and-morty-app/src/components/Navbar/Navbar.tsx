import { NavLink } from "react-router";
import styles from "./Navbar.module.scss";

export const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? styles.active : styles.link)}
            >
                Characters
            </NavLink>
        </nav>
    );
};
