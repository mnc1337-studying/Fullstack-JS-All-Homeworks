# Sign-in form (basic)

A learning project built with React + Vite. A simple sign-in form in a single `App` component. Fields are connected with `register` from react-hook-form and validated by a Zod schema.

The app runs at http://localhost:5173. Production build: `npm run build`. Linting: `npm run lint`.

## How it works

`App` creates the form with `useForm`, connects the Zod schema via `zodResolver`, and registers both fields with `register`. Validation errors appear in red under the corresponding field.

After a successful submit, the fields are cleared with `reset`, and a green message appears below the form for 2 seconds. The timer is handled in `useEffect`.

Native browser validation is disabled (`noValidate`), so error messages come from the Zod schema.

Validation rules: the email must be valid, and the password must be 3 to 8 characters long.

Styles are simple and set inline with the `style` attribute.

## Structure

```
src/
  App.jsx
  main.jsx
  index.css
```