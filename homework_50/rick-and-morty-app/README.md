# Rick and Morty Catalog

A simple character catalog built with React, TypeScript, Redux Toolkit (RTK Query) and React Router. Data comes from the [Rick and Morty API](https://rickandmortyapi.com).

## Features

- Character list with pagination
- Search by name (debounced)
- Character details page
- Request caching with RTK Query: returning to a page you have already visited shows data instantly, without a new request
- Search text and page number are stored in the URL
- 404 page for unknown routes

## Tech stack

- React + TypeScript + Vite
- Redux Toolkit (RTK Query)
- React Router
- SCSS Modules

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project structure

```text
src/
├── api/
│   └── rickAndMortyApi.ts
├── app/
│   └── store.ts
├── components/
│   ├── Navbar/
│   │   ├── Navbar.tsx
│   │   └── Navbar.module.scss
│   └── NotFound/
│       ├── NotFound.tsx
│       └── NotFound.module.scss
├── hooks/
│   └── useDebounce.ts
├── pages/
│   ├── CharacterPage/
│   │   ├── CharacterPage.tsx
│   │   └── CharacterPage.module.scss
│   └── CharactersPage/
│       ├── CharactersPage.tsx
│       └── CharactersPage.module.scss
├── types/
│   └── models.ts
├── App.tsx
├── App.module.scss
├── index.css
└── main.tsx
```