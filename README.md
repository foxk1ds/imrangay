# LEVEL UP · Catalyst

A single-page English learning studio built with React, TypeScript and Vite.

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
```

## Production build

```bash
npm run build        # type-check + Vite build -> dist/
npm run preview      # serve dist/ locally
```

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repo in Vercel. The project is preconfigured in `vercel.json`
   (framework: Vite, output: `dist/`).
3. Or deploy from the CLI:

```bash
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production deployment
```

Optional environment variable:

- `VITE_MAIL_API` — base URL of a mail service for sign-up/reset codes.
  Empty uses the on-screen demo mailbox.

All app state (accounts, progress, posts) is stored in the browser's
`localStorage`; no server or database is required for the prototype.

The original single-file build remains in `LEVEL UP (Catalyst platform).html`
for offline use and is excluded from Vercel builds via `.vercelignore`.

## Security headers

`vercel.json` sets a Content-Security-Policy. The two inline `<script>` blocks in
`index.html` are allowed by their SHA-256 hashes, so if you edit either block,
update its hash in `vercel.json` or the browser will block it:

```bash
npm run build
python3 -c "import re,hashlib,base64;h=open('dist/index.html').read();[print(\"'sha256-\"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+\"'\") for s in re.findall(r'<script>(.*?)</script>',h,re.S)]"
```
