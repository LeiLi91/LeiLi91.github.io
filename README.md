# Lei Li - Academic Homepage

An English-language academic homepage for Lei Li, a PhD candidate in Computer
Science at Cleveland State University. The site highlights research in
federated learning, efficient deep learning, mathematical optimization, and
LLM compression.

## Local development

```bash
npm install
npm run dev
npm run build
```

The homepage content lives in `app/page.tsx`, with presentation styles in
`app/globals.css` and page metadata in `app/layout.tsx`.

## GitHub Pages

The repository root also contains a framework-free `index.html` entry point
for GitHub Pages. It reuses `app/globals.css`, requires no JavaScript runtime,
and is intended for the user-site repository `LeiLi91/LeiLi91.github.io`.

To publish it, open the repository's **Settings → Pages**, choose **Deploy from
a branch**, then select the `main` branch and `/(root)` folder.
