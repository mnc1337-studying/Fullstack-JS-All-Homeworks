# Memo and useCallback App

A lightweight React application built to demonstrate and test rendering optimization techniques using `memo` and the `useCallback` hook.

## Key Features

- **Component Memoization (`memo`)**: Prevents child components (like cards and grid cells) from re-rendering when their props remain unchanged.
- **Callback Stabilization (`useCallback`)**: Preserves function references across parent state updates so components stay skipped during render cycles.
- **Render Tracking**: Makes it easy to observe and compare component re-render behavior in React DevTools or console.

## Tech Stack

- React / TypeScript / Vite
- React Router
- SCSS modules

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
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Images and SVG icons (hero.png, react.svg, vite.svg)
│   ├── components/             # Reusable and memoized UI components
│   │   ├── Card/               # Memoized card item (Card.tsx, Card.module.scss)
│   │   ├── Cell/               # Memoized grid cell (Cell.tsx, Cell.module.scss)
│   │   ├── Counter/            # Counter component triggering state updates
│   │   └── Navbar/             # Navigation component
│   ├── pages/                  # Page-level components with state & callbacks
│   │   ├── Cards/              # Cards page (Cards.tsx, Cards.module.scss)
│   │   └── Grid/               # Grid page (Grid.tsx, Grid.module.scss)
│   ├── App.module.scss         # Root component styles
│   ├── App.tsx                 # Root component & routing
│   ├── index.css               # Global styles and CSS variables
│   ├── main.tsx                # Application entry point
│   └── types.ts                # Shared TypeScript types and interfaces
├── index.html
├── package.json
└── tsconfig.json
```