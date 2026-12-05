# Academic_Website

**Laura Kaplan**
Personal academic site · [lauraekaplan.com](https://lauraekaplan.com)

## Personal academic website

Two static pages: an overview of research, publications, talks, teaching, and background,
and a full CV. The design follows the "Who Reviews the Reviewers" brochure style: serif text,
one accent color, and hairline figures.

## Contents

| File | What it does |
|---|---|
| `index.html` | Overview page: research direction, figure, publications, talks, teaching, background |
| `cv.html` | Full CV, following the wording and section order of the CV document (no phone number or address) |
| `contact.html` | Contact page: university and personal email, office, mailing address |
| `site.css` | Shared styles for both pages |
| `print.js` | Print button on the Full CV page |
| `contact.js` | Writes the personal email into the contact page so it is not in the HTML that bots read |
| `robots.txt`, `sitemap.xml` | Tell search engines to index both pages |
| `CNAME` | Tells GitHub Pages to serve the site at `lauraekaplan.com` |
| `.nojekyll` | Serves the files as-is, without a Jekyll build step |

## Hosting

```
GitHub (main branch) --> GitHub Pages --> lauraekaplan.com
                                          ^
             laurakaplan.net  ------------+  (GoDaddy forwarding, 302)
```

- Hosted for free on GitHub Pages from the root of `main`.
- DNS lives at GoDaddy: four A records for `@` (185.199.108.153, .109.153, .110.153, .111.153).
  A `www` CNAME points to `lauraekaplan.github.io`, so GitHub's certificate covers `www` too.
  Do not add domain forwarding to lauraekaplan.com.
- laurakaplan.net forwards to lauraekaplan.com with a temporary (302) redirect.

## Updating the site

1. Edit `index.html`, `cv.html`, or `site.css` and open the page in a browser to check it.
   When the CV document changes, update `cv.html` to match.
2. Commit and push to `main`. GitHub Pages republishes in about a minute.

To offer a downloadable CV, add a PDF named `cv.pdf` (without phone number or personal email)
and uncomment the link in the "Now" column of `index.html`. The Full CV page also has a print button
that saves a clean PDF from the browser.

## Established rules

- Contact details: the Tufts and personal email, the office, and the department mailing address,
  all on `contact.html`. No phone number or home address anywhere in the repo.
- Colors, type, and layout follow the house style exactly:
  ground `#FEFEF5`, panel `#ECEBE5`, text `#1f1e1c`, secondary `#5f5e58`, hairlines `#bdbbb2`,
  accent red `#9B1C1C`, links `#3D5A80`. EB Garamond for text, Cabin for labels only.
- Red marks the single most important thing in view. One red element per screen.
- No gradients, shadows, rounded cards, icon grids, sticky headers, or animation beyond color changes.
- Figures are inline SVG with one stroke weight per figure. A diagram that is too small on phones
  gets a separate tall version rather than shrinking below 11px labels.
- Each page sets a content security policy. Keep all styles in `site.css` and all scripts in `.js` files:
  inline `style=` attributes, `<style>` blocks, and `onclick` handlers are blocked.
