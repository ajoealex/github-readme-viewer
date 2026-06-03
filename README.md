# README Live Preview

**Live app:** https://ajoealex.github.io/github-readme-viewer/

A browser-based Markdown editor with a live side-by-side preview. Write or paste your README on the left and see it rendered on the right in real time — no account or install needed.

## Features

- **Live preview** — rendered output updates as you type
- **Draggable divider** — resize the editor and preview panes by dragging
- **File upload** — open any `.md`, `.txt`, or `.markdown` file from disk
- **Export** — download the rendered output as an HTML file or print to PDF
- **GitHub Flavored Markdown** — tables, strikethrough, task lists, and more via `remark-gfm`
- **Syntax highlighting** — fenced code blocks highlighted with `rehype-highlight`

## Tech Stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [react-markdown](https://github.com/remarkjs/react-markdown) with `remark-gfm` and `rehype-highlight`
- Deployed to GitHub Pages via GitHub Actions

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production (outputs to `docs/`) |
| `npm run preview` | Preview the production build locally |

## Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
