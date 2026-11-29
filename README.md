# WEBZO website (webzo.co.in)

A fast, dependency-free multi-page static site: plain HTML, CSS and vanilla JavaScript. No framework and no npm install.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero, services overview, why WEBZO, process overview, concept projects, tech stack |
| `services.html` | All six services in detail, engagement models, tech stack |
| `process.html` | Interactive 4-step timeline, sprint rhythm, FAQ |
| `work.html` | Concept projects (challenge, approach, design targets) |
| `about.html` | Story, values, company facts |
| `contact.html` | Contact details, inquiry form, what happens next |
| `privacy.html` | Privacy policy (DPDP Act 2023) |
| `404.html` | Not-found page (Netlify, Vercel and GitHub Pages use it automatically) |

```
website/
├── *.html                    generated pages (ready to deploy as-is)
├── assets/css/styles.css     design tokens, layout, animations, breakpoints
├── assets/js/site-content.js EDIT ME: hero figures, process steps, concept projects
├── assets/js/main.js         menu, tabs, timeline, modals, form, animations
├── assets/img/               logo (navy + white versions), wordmark, favicons, social preview image
├── _build/                   source for the pages (see "Editing" below)
├── robots.txt, sitemap.xml
└── netlify.toml, vercel.json optional hosting config
```

## Contact form

The inquiry form on `contact.html` sends to contact@webzo.co.in through Web3Forms. The access key is already set in `_build/blocks/contact.html` (and the generated `contact.html`). It is safe to publish: it can only send mail to the address it was created for. To change it, replace the `access_key` value and run `python3 _build/build.py`.

After deploying, send yourself a test inquiry and check it arrives (also check the spam folder the first time). The form keeps a hidden honeypot for spam and shows a confirmation screen on success; if sending ever fails, it shows visitors your email and WhatsApp instead.

*Prefer FormSubmit?* Change the form `action` to `https://formsubmit.co/ajax/contact@webzo.co.in`, delete the `access_key` input, then confirm the one-time activation email.

## Honest content

WEBZO is new, so the site only states things that are true today:
- Hero figures: 6 services, 2-hour reply time on business days, 30-day free bug-fix period (from the Master Service Agreement).
- Case studies are **concept projects**, labelled as such, with figures framed as design targets.

When you complete real client work, add it to `caseStudies` in `assets/js/site-content.js` with `concept: false` and real, verifiable results, and only with the client's written permission. Publishing invented results could breach the Consumer Protection Act, 2019 rules on misleading advertising.

## Editing

- **Hero figures, process steps, concept projects:** `assets/js/site-content.js`. No rebuild needed.
- **Colours and fonts:** tokens at the top of `assets/css/styles.css` (light theme: off-white `#F6F8FB`, navy ink `#111419`, logo cyan `#00D8E8`, text-safe teal `#0A7F8C`).
- **Illustration ("data dunes" landscape):** `_build/blocks/scape.html` (home hero), `scape_short.html` (inner page heroes), `footer_waves.html` and `cta_waves.html`. They are inline SVG layers; styles are in section 21 of `styles.css` and the scroll/pointer parallax is section 4f of `main.js`.
- **Page text, navbar, footer:** the shared header and footer live in `_build/layout.html`, each page's content in `_build/pages/`, and shared sections in `_build/blocks/`. After editing, run:
  ```
  python3 _build/build.py
  ```
  This rewrites the `.html` files in the root. (Small one-off text fixes can also be made straight in the root `.html` files, but they will be overwritten the next time you build.)
- **Working hours** (Mon to Sat, 9 AM to 6 PM IST) appear in the footer (`_build/layout.html`), the contact block and the About page.

## Run locally

```
cd website
python3 -m http.server 8080     # open http://localhost:8080
```

## Deploy

- **Netlify:** drag the `website` folder onto app.netlify.com/drop, or connect a Git repo (publish directory `.`, already set in `netlify.toml`).
- **Vercel:** run `vercel` inside the folder, or import the repo. Framework preset "Other", no build command.
- **GitHub Pages:** push the folder contents to a repo, then Settings > Pages > Deploy from branch (root).

Then point `webzo.co.in` at the host using the DNS records it shows you, and turn on HTTPS.

## Performance notes

- All motion uses `transform` and `opacity` only, for 60fps on the GPU. No WebGL, canvas, video or animation libraries.
- Images have fixed dimensions and fonts use metric-matched fallbacks to keep layout shift near zero.
- Motion turns off for visitors with "reduce motion" set; cursor effects only run on mouse/trackpad devices.
- Spotlight card, split-text reveal, count-up and magnet button are vanilla ports of ideas from React Bits (reactbits.dev), credited in the code. motionsites.ai was used for inspiration only.
