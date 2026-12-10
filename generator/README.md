# Portfolio generator

Generates your portfolio with Latest posts cards beside About.
Articles are generated and published in your separate repository.
This project only renders links: it does not generate, copy or require article files.

## Setup and build

From the repository root (the directory containing generator/ and presentations/), run in Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r generator/requirements.txt
python generator/main.py
Start-Process generator/output/index.html
```

On Linux/macOS use `source .venv/bin/activate`. Requires Python 3.10+.

## Project images

Set each card's `image` in `data/projects.json` to its public image URL.
The browser loads that URL directly. For example:

```json
"image": "https://example.com/images/stock-market.webp"
```

Local PNG, JPEG, and WebP filenames in `assets/projects/` are also supported.
Set `imageAlt` to describe the image.

The source paths below are relative to `generator/`.

## Add a portfolio post entry

Edit `data/posts.json`:

```json
{
  "title": "Latest posts",
  "limit": 3,
  "items": [
    {
      "title": "My article",
      "date": "2026-11-15",
      "summary": "A short description.",
      "url": "https://saradfrz.github.io/YOUR-POSTS-REPO/my-article.html",
      "draft": false
    }
  ]
}
```

Replace the example URL with the actual published page URL.
Any HTML filename is supported. The link is used exactly as configured.
Use the GitHub Pages URL to open the rendered article, rather than a GitHub source-file URL.
Relative paths such as `posts/my-article.html` also work if you publish those files
separately at that location.

The included article uses the existing repository path `posts/data-pipeline-engineering.html`. Keep that file in place when updating the portfolio.

Cards sort by date, newest first. `limit` controls the visible count.
`draft: true` hides an entry. Dates use YYYY-MM-DD and do not schedule publication.
Rebuild after editing JSON.

## Customize the portfolio HTML filename

In `data/site.json`, under `site`, edit:

```json
"output_file": "portfolio.html"
```

The default is `index.html`. Output is written to `output/<output_file>`.
This changes the portfolio filename only. Article filenames are managed in
your other repository; update each card's URL to match.
Old generated HTML files are not deleted when changing output_file.

## Publish

Extract the update into your existing portfolio checkout. Keep the existing posts, mobile pages, and GitHub Pages workflow. The root `index.html` is ready to publish; the updated bilingual presentation is included at `presentations/stock-market-streaming.html`.

After source edits, run the setup and build commands above. The generator refreshes both the root homepage for Pages and the preview in `generator/output/`. Each uses links relative to its own location. Commit the updated generator sources, root homepage and presentation to the portfolio repository and push to its publishing branch.

## Source files

- data/site.json: profile and portfolio content, plus output filename.
- data/projects.json: three project cards, with one optional image per card.
- data/posts.json: post card metadata and links.
- templates/index.html: markup.
- assets/style.css: styling.
- assets/script.js: existing animations.

Legacy facts data is retained in site.json but no longer rendered.
External fonts, badges and profile images remain as in the original portfolio.
