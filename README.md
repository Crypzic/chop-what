# Chop What?

Tell it what you love, what you can't eat and what you'd never touch. It tells you what to eat.

A small, fun food picker for friends. Plain HTML, CSS and JavaScript: no framework, no build step, no backend.

## How it works

- **Setup (8 quick steps):** name, allergies, diet, foods you love, foods you hate, best breakfasts, lunches and dinners.
- **Spin:** pick a meal and it suggests a dish, skipping anything that hits an allergy, your diet or a food you hate, and leaning toward what you love.
- **Surprise me:** something that's safe for you but outside your usual favourites.
- **Sounds:** synthesized in the browser with the Web Audio API (no audio files). The 🔊 button mutes them.
- **Storage:** each person's taste is saved in their own browser (`localStorage`). No accounts, nothing leaves the device.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Look and layout, including the phone sizes |
| `app.js` | Food list, setup flow, picker logic and sounds |

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server
```

## Deploy

Vercel: import this repository at vercel.com/new. Framework preset "Other", no build command, output directory is the root. Every push to `main` redeploys.
