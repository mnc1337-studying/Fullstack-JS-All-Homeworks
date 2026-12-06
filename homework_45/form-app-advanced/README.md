# Sign-in form (advanced)

A learning project built with React + Vite. A simple sign-in form made of two custom components, `Input` and `Form`. Fields are connected with `Controller` from react-hook-form and validated by a Zod schema.

The app runs at http://localhost:5173. Production build: `npm run build`. Linting: `npm run lint`.

## How it works

`Form` creates the form with `useForm`, connects the Zod schema, and passes `control` to each `Input`. After a successful submit, the fields are cleared and a message appears below the form for a few seconds.

`Input` accepts `control`, `name`, `type`, `placeholder`, and `autoComplete`. Inside, it uses `Controller`, shows the error message under the field, and highlights the field in red when it is invalid.

Validation rules: the email must be valid, and the password must be 3 to 8 characters long.

Each component's styles live next to it in a `*.module.scss` file.

## Structure

```
src/
  components/
    Form/
      Form.jsx
      Form.module.scss
    Input/
      Input.jsx
      Input.module.scss
  App.jsx
  main.jsx
  index.css
```