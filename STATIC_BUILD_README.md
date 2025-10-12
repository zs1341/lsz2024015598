# Snake Game - Static Deployment

This is a static build of the Snake Game built with Next.js. The application has been exported as static files and can be deployed to any static hosting service.

## Static Build Process

The static build was created using Next.js's static export feature:

1. Configured `next.config.js` with `output: 'export'`
2. Ran `npm run build`
3. The static output was generated in the `out` directory

## Deployment

The contents of the `out` directory can be deployed to any static hosting service:

- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any other static hosting platform

## Game Features

- Classic Snake gameplay with smooth controls
- Keyboard controls (arrow keys or WASD) for desktop
- Touch/swipe controls for mobile devices
- Score tracking and speed progression
- Pause/resume functionality
- Attractive UI with gradient colors and animations

## Project Structure

```
out/
├── index.html            # Main game page
├── 404.html             # Error page
├── index.txt            # Additional content file
├── _next/               # Compiled assets (JS, CSS, images)
│   ├── static/          # Static assets
│   └── [build-id]/      # Build-specific assets
└── 404/                 # 404 page directory
```

## Rebuilding

To rebuild the static output after making changes:

```bash
npm run build
```

The new static files will be generated in the `out` directory.