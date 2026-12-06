import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z
    .string()
    .min(3, "Password must be at least 3 characters")
    .max(8, "Password must be at most 8 characters"),
});

const App = () => {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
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
    <>
      <h1>Sign-in form</h1>
      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        <div>
          <input type="email" placeholder="Email" autoComplete="email" {...register("email")} />
          {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
        </div>
        <div>
          <input type="password" placeholder="Password" autoComplete="current-password" {...register("password")} />
          {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
        </div>
        <button type="submit">Sign in</button>
      </form>

      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
    </>
  );
};

export default App;