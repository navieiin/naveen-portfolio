# Naveen Mogilipalem — Portfolio

Static portfolio site (HTML, CSS, vanilla JS). No build step, no dependencies. Works by opening `index.html` directly or via GitHub Pages.

## Structure

- `index.html` — single Notion-style page: intro, contacts, key numbers, experience + tools, education, galleries (Shipped at work, Case studies, Projects, Product sense), how I work, about, contact. Projects and product-sense pieces open as pop-ups ("peek" dialogs) inside this page.
- `assets/notion.css` — homepage and pop-up styles; `assets/peek.js` — pop-up behaviour (open/close, shareable `#p-…` links, case studies and decks in an iframe pop-up)
- `work/health-claims.html`, `work/eval-workbench.html` — in-depth case studies (styled by `assets/site.css` + `assets/case.css`, charts in `assets/charts.js`); they hide their own header and footer when shown inside a pop-up
- `decks/spotify.html`, `decks/miro.html` — capstone slide decks (`decks/deck.css`), plus PDF versions
- `resume.html` + `assets/Naveen-Mogilipalem-CV.pdf` — the public CV (no phone number)

## CV

The CV is generated, not hand-edited. Edit `career/ats/build_cv.py` (outside this repo) and run `python build_cv.py`. It rebuilds the job-portal CV (docx/pdf/txt, with phone) and this site's `resume.html` + PDF (without phone).

## Decks

After editing a deck, regenerate its PDF with headless Chrome:

```
chrome --headless=new --no-pdf-header-footer --print-to-pdf=decks/Naveen-Mogilipalem-Spotify-Capstone.pdf decks/spotify.html
```

## Preview locally

```bash
python -m http.server 8000
```

## Content rules

- Self-initiated work is labelled as such; personas are imagined and numbers in projects are assumptions.
- Employer work is summarised at résumé level only — no proprietary screens or data.
- The phone number never goes on the public site.

## To do

- Add a photo as `assets/photo.jpg` (replaces the "NM" circle) and an `og:image` for link previews
- Add education dates
