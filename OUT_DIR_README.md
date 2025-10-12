# Static Build Output

This directory (`out`) contains the static build output of your Next.js snake game application. It can be deployed to any static hosting service.

## Contents

- `index.html` - The main page of your snake game
- `_next/` - Contains all the compiled JavaScript, CSS, and other assets
- `404.html` - Error page for non-existent routes
- `404/` - Alternative 404 page directory

## Deployment Instructions

The contents of the `out` directory can be deployed to any static hosting platform:

### GitHub Pages
1. Copy all contents of the `out` directory to your `gh-pages` branch
2. Or, if using `docs` folder option, copy to `docs` subdirectory

### Netlify
1. In your site settings, change the build directory to `out`

### Vercel
1. Set the output directory to `out` in your project settings

### AWS S3
1. Upload all contents of the `out` directory to your S3 bucket
2. Set index document to `index.html`
3. Enable static website hosting

### Other Static Hosts
For any other static hosting service, simply upload the entire contents of the `out` directory to your hosting provider.

## Notes

- The game is fully functional as a static site
- All game logic runs in the browser
- Touch controls work on mobile devices
- Keyboard controls work on desktop devices
- The game doesn't require a server or dynamic features

## Rebuilding

To regenerate the static build after making changes, run:

```bash
npm run build
```

The new output will be placed in the `out` directory, overwriting the previous build.