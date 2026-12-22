# Afrizz Portfolio

Personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Deployed automatically to GitHub Pages.

Live site: [https://afrizz19.github.io/portfolio/](https://afrizz19.github.io/portfolio/)

## Highlights

- **Flagship and featured projects**: Docs View, Status Bar Lyric, Spicetify for Android, Taskbar Lyrics, Lyrics On Wallpaper, Money Tracker, Lyrics Visualizer, and MALAZ-BOTT.
- **Category filtering**: Filter projects across Android, Desktop, and Web with live counts.
- **Accessible media and certificate previews**: Pause/Play control for animated GIFs (honoring `prefers-reduced-motion`) and a keyboard-accessible lightbox for all five certificates (Dicoding, freeCodeCamp, Cisco Networking Academy).
- **Direct contact controls**: `mailto:` action, copy-to-clipboard buttons for email and Discord handle, and links to GitHub, LinkedIn, Instagram, Threads, and Saweria.
- **GitHub Pages ready**: Configured with `base: '/portfolio/'` and automated deployment via `.github/workflows/deploy.yml`.

## Local Development

Prerequisites: Node.js 20.19+ (or 22 LTS) and npm.

```bash
git clone https://github.com/afrizz19/portfolio.git
cd portfolio
npm ci
npm run dev
```

Build and preview the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

### GitHub Pages (default)

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` and deploys it to GitHub Pages at `https://afrizz19.github.io/portfolio/`.

To use a custom domain instead, change `base` in `vite.config.ts` to `'/'`, add a `public/CNAME` file containing your domain, and update DNS records accordingly.

### Docker (optional)

Existing Docker and Nginx configuration files (`Dockerfile`, `docker-compose.yml`, `nginx.conf`, `deploy.sh`, `setup-ssl.sh`) remain available. See [README-DEPLOYMENT.md](README-DEPLOYMENT.md) for VPS setup notes.

## Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages workflow
├── public/
│   ├── certificates/              # Certificate images
│   ├── favicon_io/                # Favicons and web manifest
│   └── projects/                  # Verified project screenshots and GIF
├── src/
│   ├── components/                # Section components
│   ├── data/portfolio.ts          # Profile, projects, tech stack, certificates, links
│   ├── utils/asset.ts             # Base-aware public asset helper
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## License

Licensed under the MIT License. See [LICENSE](LICENSE).
