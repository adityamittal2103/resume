# Aditya Mittal — resume website

Live site: https://adityamittal2103.github.io/resume/

A single-page resume written in semantic HTML, one external stylesheet and a
small script. No framework, no preprocessor, no build step. All content comes
from Aditya's CV.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Content and structure (semantic HTML5) |
| `style.css` | All styling, in 18 numbered sections; the contents list is at the top of the file |
| `script.js` | Enhancements only: entrance, active-section marker, phone menu, scroll reveals, the timeline's "now" marker, copy-email button, grid overlay |
| `favicon.svg` | Tab icon |
| `25120071_WD_MTProject.pdf` | Project write-up with the repository and live links |

## Run it locally

Open `index.html` in a browser, or serve this folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000/.

## Notes for reading the CSS

- Mobile-first: the base rules are the phone layout (4 columns); min-width
  media queries add the tablet (8 columns, 48em) and desktop (12 columns, 64em)
  layouts.
- Most components place themselves with `--label-span` and `--content-span`,
  so the media queries mostly change tokens rather than rewrite components.
- The education timeline is positioned entirely by custom properties
  (`--from`, `--to`, `--at`) and `calc()`.
- All asset paths are relative, so the site works under the `/resume/` project
  path on GitHub Pages.
- "Show grid" in the footer overlays the column grid the layout is built on.
