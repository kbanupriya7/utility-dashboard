<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# React Utility Dashboard

A responsive React application featuring two useful utilities: a Counter and a Random Number Generator. Built using React functional components and the `useState` hook.

## Features

### 1. Counter
- Starts at 0.
- Increment and Decrement functionality.
- Prevents the counter from going below 0.
- Reset button to return the counter to 0.
- Displays "Minimum limit reached" when the counter value is 0.

### 2. Random Number Generator
- Generates random integers between 1 and 100.
- Displays "No number generated yet" before the first generation.
- Generates a new random number each time the button is clicked.

## Technologies Used
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## React Concepts Used
- useState Hook
- Functional Components
- Event Handling
- Conditional Rendering
- Component Separation

## Project Structure

```text
utility-dashboard/
├── src/
│   ├── components/
│   │   ├── Counter.jsx
│   │   └── RandomNumber.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kbanupriya7/utility-dashboard.git
```

### 2. Navigate to the project folder

```bash
cd utility-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Author

Banupriya
>>>>>>> 3a6285cde605deb92ccdc4e19d5fd88acd329702
