# Naveen Mogilipalem — Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It has no build step, backend or paid dependency.

## Files

- `index.html` — complete portfolio: profile, experience, projects, research, capabilities, education and contact
- `assets/site.css` — responsive visual design
- `assets/site.js` — mobile navigation, project filters and accessible project-detail dialogs
- `assets/favicon.svg` — local favicon

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `naveen-portfolio`).
2. Upload the **contents** of this folder to the repository root. `index.html` must be at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for the deployment. GitHub Pages will show the public URL in the Pages settings.

The `og:url` in `index.html` is a placeholder for a GitHub Pages address; update it if you publish under a different username or custom domain.

## Before publishing

- Confirm that all dates, titles and descriptions match your preferred public CV.
- The CV gives Vertafore as Dec 2021–Aug 2025, while your career history describes a progression from Implementation Engineer to Product Owner. The site uses the overall CV dates and describes the progression without inventing a transition date.
- The online-payment adoption figure is presented as reported year-one adoption. The 2% fee / $10,000 per state calculation is not presented as realised revenue.
- Deloitte's estimated click and form-conversion figures are not published as achieved outcomes because the CV marks them for verification.
- Proposed project ideas are labelled as proposed. The procurement tracker is described as an independent project in progress; the site does not claim that planned multi-CPV features are already complete.
- The public contact email is `naveenmogilipalem@gmail.com`. A phone number from the CV is intentionally not displayed on the public page.

## Editing

Edit text directly in `index.html`. Shared visual styles are in `assets/site.css`; interactions are in `assets/site.js`. Keep paths relative so the site works on GitHub Pages project URLs.
