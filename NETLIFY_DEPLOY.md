# Deploy to Netlify

## Option 1: Netlify Drop

1. Open this project folder in VS Code.
2. Run:

```bash
npm install
npm run build
```

3. Open Netlify Drop in your browser.
4. Drag the generated `dist` folder into Netlify.

## Option 2: Git deployment

1. Push this project to GitHub.
2. In Netlify, import the GitHub repository.
3. Netlify will read `netlify.toml` automatically.

Build settings are already configured:

- Build command: `npm run build`
- Publish directory: `dist`

SPA redirects are also configured.
