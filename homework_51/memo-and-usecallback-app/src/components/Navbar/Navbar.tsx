import { NavLink } from "react-router";
import styles from "./Navbar.module.scss";

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

export const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" end className={getLinkClass}>
        Cards
      </NavLink>
      <NavLink to="/grid" className={getLinkClass}>
        Grid
      </NavLink>
    </nav>
  );
};
