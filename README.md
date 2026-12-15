# Himani Sharma – Portfolio Website

This is a static website built with [Astro](https://astro.build). Static means there is no database and nothing to maintain: just pages and pictures that load very fast, hosted for free.

## 1. What is in this folder (and what you will actually touch)

```
public/images/        <- ALL your pictures live here
src/content/projects/ <- ONE text file per project (title, text, which images)
src/data/             <- text for Home, About, galleries, email and social links
src/pages/            <- the page layouts (you rarely need to touch these)
src/styles/global.css <- colours, font sizes, spacing
src/scripts/          <- animations and the Create page code
```

Things you will change most often:

| I want to change...                          | Open this file                          |
| -------------------------------------------- | --------------------------------------- |
| My email, LinkedIn, Instagram, Behance links | `src/data/site.ts`                      |
| Text and photos on the About page            | `src/data/about.ts`                     |
| Illustration and Photography galleries       | `src/data/galleries.ts`                 |
| Home page tiles and the rolling words        | `src/data/home.ts`                      |
| A project's text, images or order            | `src/content/projects/project-name.md`  |
| Colours, font sizes or spacing               | `src/styles/global.css` (top of file)   |

## 2. Replace the placeholder pictures

The pictures in `public/images/` are temporary crops taken from your design screenshots, so they are low quality. Replace them with your real images:

1. Export each image from your design files as **WebP** (or JPG), around 2000 pixels wide. Keep each file under about 500 KB so the site stays fast. [squoosh.app](https://squoosh.app) is a free tool for this.
2. Give it **the same file name** as the placeholder and upload it into the same folder. If your file is a `.jpg`, also change the path in the project file or data file (`.webp` becomes `.jpg`).

## 3. Add or change a project

Each project page is one file in `src/content/projects/`. The same kind of file also makes the Illustration and Photography gallery pages (`category: gallery`).

To add a project: put its images in a new folder such as `public/images/my-new-project/`, copy an existing file in `src/content/projects/`, rename it (for example `my-new-project.md`), and edit it:

```
---
heading: "My New\nProject"   # big title on the page. \n = line break
title: My New Project        # name used on cards
category: branding           # branding, exhibition (or gallery)
order: 4                     # smaller numbers show first
layout: wide                 # wide = full width card, half = two side by side
tagline: "One line about the project"
cover: /images/my-new-project/cover.webp
hero: /images/my-new-project/hero.webp     # big picture at the top
services:                    # the list on the left
  - Branding
  - Packaging Design
more:                        # two projects suggested at the bottom
  - roast
  - misfit
gallery:
  - src: /images/my-new-project/01.webp
    size: wide
  - src: /images/my-new-project/02.webp
    size: third
  - src: /images/my-new-project/03.webp
    size: twothirds
  - heading: "A small heading"        # optional heading between groups
  - text: "A short line of text."     # optional text between rows
---

Write the project story here. Leave an empty line between paragraphs.
```

**How the picture grid works.** The page is divided into 6 columns with an equal gap, exactly like your design. Each row must add up to a full row:

| Row                      | Sizes to use                    |
| ------------------------ | ------------------------------- |
| One big picture          | `wide`                          |
| Big + small              | `twothirds` + `third`           |
| Two equal pictures       | `half` + `half`                 |
| Three small pictures     | `third` + `third` + `third`     |

The picture heights follow the same proportions on every page, so rows always line up.

Advanced, only if you need it: add `newRow: true` to start a picture on a new row when the previous row is left incomplete on purpose, and `height: 17` (a number) to give one row a custom height.

The line under the page title is optional: add `subtitle: "..."` at the top of a file to show one.

## 4. Put the site online (free)

You need two free accounts: **GitHub** (stores your files) and **Cloudflare** (shows your site to the world). Netlify works as well.

### Step A: Create a GitHub account and upload the files

This project has about 220 files, mostly pictures. GitHub's website only accepts around 100 files per upload, so use the free **GitHub Desktop** app instead. It has no limit and is simpler.

1. Go to [github.com](https://github.com) and sign up for a free account.
2. Download and install **GitHub Desktop** from [desktop.github.com](https://desktop.github.com) and sign in with your new account.
3. Unzip this project on your computer. Remember where the unzipped folder is.
4. In GitHub Desktop choose **File, Add local repository**, then pick the unzipped folder.
5. It will say the folder is not a repository yet. Click the link **create a repository**, then **Create repository**.
6. In the bottom left write a short message such as `First version` and click **Commit to main**.
7. Click **Publish repository** at the top. Name it `portfolio`. You can keep the code private (Cloudflare can still read it once you connect GitHub).

Later, when you change something on your computer, open GitHub Desktop, write a message, click **Commit to main**, then **Push origin**. The site updates a minute later.

### Step B: Publish with Cloudflare Pages

1. Sign up at [cloudflare.com](https://www.cloudflare.com) (free).
2. In the dashboard go to **Workers & Pages**, then **Create application**, then choose the **Pages** option and **Connect to Git**.
3. Connect your GitHub account and pick the `portfolio` repository.
4. Set these:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Open **Environment variables** and add `NODE_VERSION` with the value `22` (this site needs a recent Node version)
5. Click **Save and Deploy**. After a minute or two you get a free address like `portfolio-xxx.pages.dev`.

Menu names change from time to time. If something looks different, tell me what you see on screen and I will guide you.

**Netlify instead:** Add new site, Import an existing project, GitHub, pick the repository. Build command `npm run build`, publish directory `dist`, and add the environment variable `NODE_VERSION` = `22`.

### Step C: Updating the site afterwards

Every time you change a file on GitHub, the site rebuilds itself within about a minute.

- **Edit text:** open the file on GitHub, click the pencil icon, change the text, click **Commit changes**.
- **Add or replace images:** open the folder on GitHub, then **Add file**, **Upload files**, **Commit changes** (up to about 100 files at a time). Or copy them into the folder on your computer and use GitHub Desktop.

### Step D: Your own domain (optional, about 10 to 15 dollars a year)

Buy a domain such as `himanisharma.com` from any registrar (Cloudflare Registrar sells them at cost). In Cloudflare Pages open your project, then **Custom domains**, and follow the steps. Then put your domain in `astro.config.mjs` where it says `site:`.

## 5. See the site on your own computer (optional)

You only need this if you want to preview changes before they go live.

1. Install **Node.js** (the LTS version) from [nodejs.org](https://nodejs.org).
2. Open a terminal in this folder and run `npm install`, then `npm run dev`.
3. Open the address it shows (usually http://localhost:4321).

## 6. Good to know

- **Spacing:** every gap on the site comes from one scale at the top of `src/styles/global.css` (`--space-xs` to `--space-2xl`, plus `--gap` between pictures). Change a value there and the whole site keeps its rhythm. Avoid typing one-off pixel gaps in pages.
- **Rolling word on the Home page:** "Designing" stays fixed and the next word rolls through the list in `src/data/home.ts` (`words`). Speed is set in `src/scripts/animations.js` (`hold` and `speed`). With reduced motion switched on, visitors see "Designing Systems" without movement.
- **Phone:** the layouts change at small widths to follow your phone designs (tiles become bars, pairs stay side by side). Test by narrowing the browser window.
- **Animations** are in `src/scripts/animations.js`. On any page element, `data-split` makes a heading's lines slide up, `data-reveal` fades something in as it scrolls into view, and `data-parallax` makes the picture inside a box move gently. They are switched off automatically for visitors who prefer reduced motion.
- **Create page:** drawing and typing happen in the visitor's browser and nothing is uploaded. "Download postcard" saves a PNG. "Send postcard" opens the phone's share sheet where available. On a computer it saves the PNG and opens an email with the message filled in, and the visitor attaches the image.
- **Font:** the site uses Bricolage Grotesque, a free Google font. To change the font, add its files to `public/fonts/`, add an `@font-face` rule in `src/styles/global.css`, and change the `--font` line at the top of that file.
