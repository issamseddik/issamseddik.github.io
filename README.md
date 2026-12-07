# issamseddik.github.io

Personal research page of Issam Seddik, live at <https://issamseddik.github.io>.

Plain HTML and CSS, no build step. GitHub Pages serves this branch as is (`.nojekyll`).

- `index.html`: the whole page (about, research, publications, news, experience, education)
- `assets/style.css`: the only stylesheet · `assets/app.js`: animations (typing, paper desk, scroll-verified log)
- `assets/thumbs/`: grayscale first-page images of the papers (`pdftoppm -f 1 -l 1 -singlefile`)
- `assets/papers/`: paper PDFs · `assets/Issam_Seddik_CV.pdf`: CV
- `cv/`, `publications/`: redirects kept for old links

To update: edit `index.html`, commit, push. Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

The previous al-folio version of the site is kept on the `al-folio-archive` branch.
