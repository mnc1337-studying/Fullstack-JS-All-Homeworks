# Users and Todos (Redux Toolkit + TypeScript)

A simple React + TypeScript application built with Redux Toolkit (`createAsyncThunk`), React Router, and SCSS Modules. It fetches and displays **todos** and **users** from a MockAPI backend using two separate Redux slices.

## Features

- Two independent Redux slices: `todos` and `users`
- Asynchronous data fetching with `createAsyncThunk` and request status tracking (`idle` | `loading` | `succeeded` | `failed`)
- Typed Redux hooks (`useAppDispatch`, `useAppSelector`)
- Client-side routing with React Router (`Home`, `Todos`, `Users`, and catch-all `404` page)
- Local task completion toggle on the `Todos` page
- Summary dashboard on the `Home` page showing loading status and counts
- Scoped styling with SCSS Modules

## Pages

- **Home** - summary of todos (finished out of total) and users
- **Todos** - list of todos with a checkbox
- **Users** - list of users with avatars
- **404** - fallback page for unknown routes

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
├── app/
│   ├── hooks.ts
│   ├── store.ts
│   └── slices/
│       ├── todosSlice.ts
│       └── usersSlice.ts
├── components/
│   └── Navbar/
│       ├── Navbar.tsx
│       └── Navbar.module.scss
├── pages/
│   ├── Home/
│   ├── Todos/
│   ├── Users/
│   └── NotFound/
├── types/
│   └── models.ts
├── App.tsx
├── index.css
└── main.tsx
```