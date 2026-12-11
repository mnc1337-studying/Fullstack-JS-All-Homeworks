import { NavLink } from "react-router";
import styles from "./ExtendedNavLink.module.scss"

export const ExtendedNavLink = ({ to, children, ...props}) => {
    return <NavLink to={to} className={({isActive}) => `${styles.navLink} ${isActive ? styles.active : ""}`} {...props}>{children}</NavLink>;
};