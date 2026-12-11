import styles from "./FetchError.module.scss";

export const FetchError = () => {
    return <h2 className={styles.error}>Failed to fetch</h2>;
};