import { Link } from "react-router";
import styles from "./ExtendedLink.module.scss"

export const ExtendedLink = ({ to, children, ...props }) => {
    return <Link to={to} className={styles.link} {...props}>{children}</Link>;
};