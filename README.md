# Naveen Mogilipalem — Portfolio

Static portfolio site (HTML, CSS, vanilla JS). No build step, no dependencies. Works by opening `index.html` directly or via GitHub Pages.

## Structure

- `index.html` — homepage: positioning, proof metrics, selected work, experience, approach, learning, about, contact
- `work/health-claims.html` — flagship concept case study (journey map, RICE, wireframes, AI eval plan, metric tree, interactive dashboard)
- `work/procurement-pipeline.html` — built case study (EU TED procurement pipeline; numbers taken from that repo's README)
- `work/eval-workbench.html` — AI evaluation concept case study (rubric, review-queue wireframe, release-gate dashboard)
- `assets/site.css` — shared styles; `assets/case.css` — case study, wireframe and dashboard styles
- `assets/charts.js` — small SVG chart helpers (line, bar, dumbbell) with tooltips and data-table fallback
- `assets/site.js` — mobile navigation, footer year

## Preview locally

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## CV

`resume.html` is the source for the one-page CV. To regenerate the PDF after editing:

```
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf=assets\Naveen-Mogilipalem-CV.pdf resume.html
```

Check it is still one page. The phone number is intentionally left off the public CV.

## Content rules

- Concept projects are labelled "Concept · Self-initiated"; dashboard data in them is labelled illustrative.
- Employer work is summarised at résumé level only — no proprietary screens or data.
- When concept assumptions are validated (e.g. real interviews), replace the persona/assumption text with findings.

## To do

- Add a photo to the About section and an `og:image` for link previews
- Add a screenshot of the procurement dashboard to `work/procurement-pipeline.html`
- Add education dates
- For EU applications: consider self-hosting fonts instead of Google Fonts (GDPR)
