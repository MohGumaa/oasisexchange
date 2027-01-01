# Oasis Exchange: website designs

Four designs, each in blue and green. Plain HTML, Tailwind CSS v4 and a small script. No build step is needed to publish.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `oasis-exchange-designs`.
2. Add everything in this folder, including `.nojekyll`, so that `index.html` is at the top level. Use GitHub Desktop or the commands below: the website's upload page takes only 100 files at a time, and this folder has more.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/oasis-exchange-designs/`.

With the command line:

```bash
git init -b main
git add .
git commit -m "Oasis Exchange design previews"
git remote add origin https://github.com/YOUR-USERNAME/oasis-exchange-designs.git
git push -u origin main
```

## Folders

| Path | What it is |
| --- | --- |
| `index.html` | Page to share with the client, with links to every design |
| `v1-blue`, `v1-green` | Version 1, friendly |
| `v2-blue`, `v2-green` | Version 2, premium. `mobile/` holds its phone design; phones are sent there automatically |
| `v3-blue`, `v3-green` | Version 3, light and clear |
| `v4-blue`, `v4-green` | Version 4, modern. `ar.html` is the Arabic home page |
| `assets/` | Shared photos, flags and scripts |
| `assets/js/content.js` | Services, news posts and job openings, shared by all eight designs |

Each design folder has the pages, `css/tailwind.css` (source), `css/style.css` (compiled) and `js/` (page templates and sample data).

## Change something

- **Colours:** edit the `@theme` block in a design's `css/tailwind.css`, then rebuild:

  ```bash
  npm install tailwindcss @tailwindcss/cli
  npx @tailwindcss/cli -i v4-blue/css/tailwind.css -o v4-blue/css/style.css --minify
  ```

- **Text and sample rates:** each page is stored twice: as finished HTML in `page.html`, and as the template in `js/page.js` that runs the calculator and tabs. Change both, because the template redraws the page when it loads.
- **Services, news and jobs:** edit `assets/js/content.js` once. The finished HTML of `services`, `news`, `article` and `careers` holds a copy that shows until the script loads, so update that too before launch. `article.html?post=...` shows any post by its `slug`.
- **Announcement pop-up:** edit the list at the top of `assets/js/announce.js`: text, picture, button, and the first and last day it shows. It opens on the home pages once per visit. To preview one at any time, add its `slug` to the address, for example `v4-blue/index.html?notice=new-year`. Its styles are in `assets/css/announce.css`. `holiday-hours` and `central-bank` are marked `draft: true`, so they open only from their preview links; delete `draft` to put one live.
- **Colour switcher:** the small bar on each page comes from `assets/js/preview.js`. Remove that line from a page to hide it.

## Before launch

- Rates are samples. The live site needs the rates feed and the margins set by Oasis.
- Branch photos are AI-made. Replace them with photos of the real branches.
- `team-1.jpg` to `team-4.jpg` are Unsplash stock portraits, not Oasis staff. Replace them with real photos.
- News posts and job openings are examples. Oasis must confirm the extra services listed under the three main ones.
- The announcements are examples. Oasis must confirm the ID rule and its [date] before it is shown.
- Holiday hours in the notice pop-up are samples. Check the Central Bank pop-up against the original notice (CBUAE/MCS/2026/2058, 17 April 2026): its text comes from press reports.
- The site invites customers to use WhatsApp for rates, large amounts and complaints. Oasis compliance must check this against the same notice.
- The date and time in the header are live (UAE time). They do not show when the rates last changed: connect that to the rates feed.
- Fill in the details in [brackets] and confirm the Downtown Dubai hours and phone number.
- The legal pages are drafts and need a lawyer's approval.
- Forms do not send anything yet.
- Pages carry `noindex`, so search engines skip this preview. Remove it on the live site.
