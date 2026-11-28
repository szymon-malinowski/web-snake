# Snake

A responsive, single-page Snake game built with Vite, TypeScript, and React.

## Features

- Keyboard controls with arrow keys or WASD
- Touch-friendly mobile controls
- Score and persistent best score
- Pause, restart, and game-over states
- FPS-based movement using `requestAnimationFrame`
- Mobile-first layout with a viewport-fitted board and no page scrolling
- React UI organized with Atomic Design

## Component structure

```text
src/
├── App.tsx
├── main.tsx
├── types.ts
└── components/
    ├── atoms/
    ├── molecules/
    └── organisms/
```

`App.tsx` owns the game state and loop. Components in the three Atomic Design layers handle the presentation and controls.

## Commands

```bash
npm install
npm run dev       # Start the development server
npm run lint      # Run Oxlint
npm run build     # Type-check and create a production build
npm run preview   # Preview the production build
```
