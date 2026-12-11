# Pancha Pakshi (பஞ்சபட்சி)

### 👉 Open the app: **https://hami1996.github.io/pancha-pakshi/**

📖 **Read the book guide (English + simple Tamil):** https://hami1996.github.io/pancha-pakshi/book.html

Find your Pancha Pakshi birth bird and the best times of the day, week and month. Free, no sign-up, works offline, and can be installed on a phone, tablet or laptop.

- Languages: Tamil, Telugu, Kannada, Malayalam, Hindi, English
- Save family and friends once and see everyone's day together
- Month calendar with a downloadable calendar file (.ics)
- Light and dark mode

Tables follow Bogar's Pancha Pakshi Sastiram (1934 edition). This is a traditional timing guide, not science, and not for medical, legal or money decisions.

## For developers

Static PWA, no build step and no backend. All birth details stay in the browser (localStorage).

- `index.html` is the whole app (calculator, six languages, planner, share cards)
- `sw.js` caches it for offline use, `manifest.webmanifest` makes it installable
- Hosted on GitHub Pages from the `main` branch. Also deployable on Vercel or Netlify.
