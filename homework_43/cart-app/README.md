# React Shopping Cart

A simple React shopping cart application built to practice global state management using the **React Context**.

## Features

- **Product List:** Browse available items and add them to the cart (with visual state updates when an item is already added).
- **Cart Counter:** Displays the current count of items in the cart.
- **Cart List & Total:** Lists added items and automatically calculates the total price.
- **Unique Item IDs:** Uses the built-in browser `crypto.randomUUID()` method to assign unique keys to cart entries.

## Tech Stack

- **React** (Context, `useState`, `useContext`)
- **Vite**
- **SCSS** & **classnames**

## Project Structure

```text
src/
├── components/
│   ├── CartCounter/      # Displays total number of items in the cart
│   ├── CartList/         # Renders added items and total price
│   └── ProductList/      # Displays products and "Add to cart" actions
├── contexts/
│   └── CartContext/
│       ├── CartContext.js
│       └── CartProvider.jsx
├── App.jsx
└── main.jsx