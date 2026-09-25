# Ameer Muavia Shah — portfolio

Source for [maveeshah.github.io](https://maveeshah.github.io), a static portfolio covering my engineering experience, skills, personal ventures, and selected project work.

## Pages

- `index.html` — introduction, practice areas, ventures, and career overview
- `about.html` — detailed work history and skills
- `projects.html` — ventures and Frappe/ERPNext case studies
- `contact.html` — contact links and résumé download

The four pages share `styles.css` and `script.js`. Case studies are loaded from `projects.json`; update that file to add or edit a case study. `resume.pdf` is linked from the header, About, and Contact pages.

## Preview locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. A local server is needed because the Projects page fetches `projects.json`.

The site has no build step. Push to the repository's `main` branch to publish through GitHub Pages.
