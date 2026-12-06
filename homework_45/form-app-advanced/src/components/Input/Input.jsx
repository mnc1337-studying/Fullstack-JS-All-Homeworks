import { Controller } from "react-hook-form";
import styles from "./Input.module.scss";

export const Input = ({ control, name, type = "text", placeholder, autoComplete }) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const fieldClassName = fieldState.invalid
                    ? `${styles.field} ${styles.invalid}`
                    : styles.field;

                return (
                    <div className={styles.container}>
                        <input
                            {...field}
                            id={name}
                            type={type}
                            placeholder={placeholder}
                            autoComplete={autoComplete}
                            aria-invalid={fieldState.invalid}
                            className={fieldClassName}
                        />
                        {fieldState.error && <p className={styles.error}>{fieldState.error.message}</p>}
                    </div>
                );
            }}
        />
    );
};