# NEXUS LEARNING + NEXUS ARCADE

A static HTML/CSS/JavaScript project designed for free GitHub Pages hosting.

## Files
- `index.html` — page structure
- `styles.css` — visual design and responsive layout
- `app.js` — navigation, activities, hidden arcade entry, local saves, favorites, and six mini-games

## Change the arcade search phrase
Open `app.js` and edit the first configuration line:
```js
const SECRET_PHRASE = "ORBIT-47";
```
Choose a phrase you like. Enter it in the learning hub search bar to open the arcade. This is only a hidden entrance, not a secure password: all JavaScript in a public static website can be inspected. Do not use a real password.

## Run locally
Open `index.html` in a modern browser. For best results, use a simple local web server or the VS Code Live Server extension.

## Publish free with GitHub Pages
1. Create a GitHub repository named `nexus-learning`.
2. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then Save.
6. Wait for GitHub Pages to publish the site. The repository's Pages screen will show its URL.

GitHub Pages serves static files. High scores and other saved data use local storage in each visitor's browser, so they are not shared across devices or users.

## Cost
The source code uses no paid APIs, database, backend, or subscription. GitHub Pages is available on eligible public repositories under GitHub Free. Third-party font loading is optional; the site has system font fallbacks.

## Local saving
The site saves high scores, favorite games, arcade search/filter settings, and correct quiz completion counts in the current browser using localStorage. Data stays on that browser profile and is not synced to other devices. Clearing browser data can erase it. External websites may use their own separate save systems.

## Navigation and external links
Internal sections use same-tab hash navigation. External game and learning links use ordinary same-tab links. The proxy section is an educational privacy directory, not a proxy service or network-filter bypass.
