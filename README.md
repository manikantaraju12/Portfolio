# Portfolio — Sai Ganesh Manikantaraju Nagulapalli

Fast single-page portfolio. Pure HTML + CSS + JS, **no build step** — Vercel deploys it as-is.

```
portfolio/
├── index.html        page content (all your links already wired in)
├── styles.css        styling + theme variables
├── script.js         nav, scroll reveals, counters, contact form
(images are embedded inside index.html — no separate assets needed)
│   ├── profile.png   hero cutout (green screen removed)
│   └── avatar.png    circular about-photo
├── vercel.json
└── README.md
```

Everything is already filled in with your real details: résumé, GitHub, LinkedIn,
LeetCode, HackerRank, CodeChef, Codeforces, all three projects, certifications,
internship, education and contact info. **No placeholders to edit** — it's ready to ship.

## Deploy to Vercel

**Easiest — drag & drop**
1. Go to https://vercel.com and log in.
2. Add New → Project → use the drag-and-drop deploy, and drop this `portfolio` folder.
3. You get a live URL in seconds.

**Vercel CLI**
```bash
npm i -g vercel
cd portfolio
vercel          # preview
vercel --prod   # go live
```

**GitHub (auto-redeploy on every push)**
1. Push this folder to a GitHub repo.
2. Vercel → Add New → Project → import the repo.
3. Framework preset: **Other**, build command empty, output dir `./`. Deploy.

## Notes
- The **contact form** opens the visitor's email app pre-filled to your address — works
  with zero backend. Want real inbox submissions instead? Create a free form endpoint at
  formspree.io and I can switch the form over to it.
- **Theme:** the variables at the top of `styles.css` (`--copper`, `--ink`, fonts) control
  the whole look.
- **Certifications** show as styled cards. If you have the certificate images, drop them in
  `assets/` and I can make each card open the image in a popup like your reference site.
