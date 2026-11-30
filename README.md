# JavaScript Starter

**A small website in plain JavaScript modules. No framework, no install, no build step.**

```bash
git clone https://github.com/brendan-in-tech/javascript-typescript-starter.git
cd javascript-typescript-starter
python3 -m http.server 8000
```

Open <http://localhost:8000>. It needs a local server because browsers block JavaScript modules opened straight from a file.

## What is in it

| File | What it does |
|---|---|
| `src/main.js` | Starts everything when the page loads |
| `src/utils/router.js` | Scrolls to `#home`, `#about` and `#contact` |
| `src/utils/theme.js` | Dark mode, remembered in the browser |
| `src/components/cards.js` | Cards |
| `src/components/modal.js` | Pop-up window |
| `src/components/contact.js` | Contact form with validation |
| `src/styles/main.css` | All styles |

## Add a component

1. Create `src/components/name.js` and export an `initName` function.
2. Import it in `src/main.js`.
3. Call it inside `initApp`.

## Good to know

Despite the repository name, there is no TypeScript yet, and no `package.json`.

## License

No `LICENSE` file yet. The previous README said MIT.
