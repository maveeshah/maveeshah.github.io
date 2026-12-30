# maveeshah.github.io

Source for [maveeshah.github.io](https://maveeshah.github.io). One static page, no build step. Pushing to `main` publishes it.

- `index.html`: all the content
- `styles.css`: light and dark colours, layout
- `script.js`: draws the thread and straightens it on scroll
- `about.html`, `projects.html`, `contact.html`: redirects for old links
- `resume.pdf`: replace the file and keep the name to update the résumé
- `share.png`: the preview image for shared links

The typeface is Familjen Grotesk, under the licence in `fonts/OFL.txt`.

Preview with `python3 -m http.server 8000`, then open <http://localhost:8000>.
