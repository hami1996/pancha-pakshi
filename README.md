# Pancha Pakshi web app

Static PWA, no build step and no backend. All birth details stay in the browser (localStorage).

- `index.html` is the whole app (calculator, six languages, planner, share cards)
- `sw.js` caches it for offline use, `manifest.webmanifest` makes it installable
- Deploy: drop this folder on Vercel, Netlify or GitHub Pages. For Vercel: `vercel --prod`

Tables follow Bogar Pancha Pakshi Sastiram (1934 edition). Traditional guidance, not a guarantee.
