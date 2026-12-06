import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../Input/Input.jsx";
import styles from "./Form.module.scss";

const formSchema = z.object({
    email: z.email("Enter a valid email"),
    password: z
        .string()
        .min(3, "Password must be at least 3 characters")
        .max(8, "Password must be at most 8 characters"),
});

export const Form = () => {
    const [successMessage, setSuccessMessage] = useState("");

    const { control, handleSubmit, reset } = useForm({
        defaultValues: {
            email: "test@gmail.com",
            password: "12345678",
        },
        resolver: zodResolver(formSchema),
    });

    useEffect(() => {
        if (!successMessage) return;

        const timerId = setTimeout(() => setSuccessMessage(""), 2000);

        return () => clearTimeout(timerId);
    }, [successMessage]);

    const handleFormSubmit = (data) => {
        console.log("Submitted:", data);
        setSuccessMessage(`Signed in as ${data.email}`);
        reset({ email: "", password: "" });
    };

    return (
        <section className={styles.container}>
            <h1 className={styles.title}>Sign-in form</h1>

            <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)} noValidate>
                <Input control={control} name="email" type="email" placeholder="Email" autoComplete="email" />
                <Input
                    control={control}
                    name="password"
                    type="password"
                    placeholder="Password"
                    autoComplete="current-password"
                />
                <button className={styles.button} type="submit">Sign in</button>
            </form>

            {successMessage && <p className={styles.success}>{successMessage}</p>}
        </section>
    );
};