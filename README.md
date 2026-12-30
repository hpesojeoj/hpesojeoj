# Joe Joseph, developer portfolio

A one-page portfolio built with **React 19 and Vite**. The design follows the big flat wordmark footers collected on [footer.design](https://www.footer.design/), and is built on two facts about the name:

- **JOE is spelled inside JOSEPH.** In the hero the second line starts as JOE, then S, P and H open up.
- **`hpesojeoj`, the GitHub and LinkedIn handle, is the name backwards.** In the footer the letters change places to show it.

What matters on the page stretches: the letter under the pointer, the words that sway the spam checker, the job being read.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
npm run lint       # ESLint
```

## Make it yours

The facts live in **`src/data/config.js`**: profile, links, skills, projects, experience, education and certifications. Set `github` or `demo` on a project to give it a link.

| What | Where |
| --- | --- |
| Colours, spacing, type | the top of `src/page.css` |
| Letter shapes | `src/lib/glyphs.js` |
| How the letters move | `src/lib/stretch.js` |
| Texts the spam checker learns from | `src/data/messages.js` |
| Résumé, link preview, favicon | `public/resume.pdf`, `public/share.jpg`, `public/favicon.svg` |

After the first deploy, set the canonical link in `index.html` and give `og:image` the full address of `share.jpg`.

**Contact form**

The form validates name, email, subject and message. To deliver messages:

- Set `links.email` and the form opens the visitor's email app with the message filled in, **or**
- Create a free form at [Formspree](https://formspree.io), then set `formEndpoint` to its URL (e.g. `https://formspree.io/f/abcdwxyz`) to send messages directly without leaving the page.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repository. It detects Vite automatically (settings are also pinned in `vercel.json`: build `npm run build`, output `dist`).
3. Click **Deploy**.

Or from the command line:

```bash
npm i -g vercel
vercel           # preview deployment
vercel --prod    # production
```

Unknown URLs are served `dist/404.html`, the custom not-found page.

## Project structure

```
├─ index.html          # metadata, fonts
├─ 404.html            # not-found page
├─ public/             # favicon, résumé, link preview
└─ src/
   ├─ data/            # config.js (the facts), messages.js (sample texts)
   ├─ lib/             # glyphs.js, stretch.js (the lettering), spam.js (Naive Bayes on TF-IDF)
   ├─ components/      # Nav, Hero, Checker, Work, Projects, About, Contact, Footer, Wordmark
   ├─ page.css
   ├─ main.jsx         # page entry
   └─ notfound.jsx     # 404 entry
```

## Notes

- With the system's **reduce motion** setting on, nothing animates and the full name shows at once.
- Fonts: Archivo (variable width) and Anek Malayalam, from Google Fonts.
