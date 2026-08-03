# BN Decks

Shareable client deck viewer. Each deck gets its own URL, and a deck is either a
single PDF or a folder of images.

Live decks:

| Deck | URL |
| --- | --- |
| Seminole Big Cypress — Design Additions 2026 | https://bn-decks.vercel.app/big-cypress |

`/` redirects to whichever deck is set as `defaultDeckSlug` in `lib/decks.ts`, so
links shared before decks had their own routes still work.

## Add a PDF deck

1. Create the folder and drop the PDF in, named exactly `deck.pdf`:

   ```bash
   mkdir -p public/decks/acme-resort
   cp ~/Desktop/whatever.pdf public/decks/acme-resort/deck.pdf
   ```

2. Register it in `lib/decks.ts`:

   ```ts
   {
     slug: "acme-resort",
     title: "Acme Resort — Concept Review",
     description: "Design review deck",
     kind: "pdf",
   },
   ```

3. Commit and push. Vercel deploys in about a minute.

   ```bash
   git add public/decks/acme-resort lib/decks.ts
   git commit -m "add deck: Acme Resort"
   git push
   ```

4. Send the client `https://bn-decks.vercel.app/acme-resort`.

## Add an image deck

Same as above, except drop the slide images into the folder instead of a PDF and
use `kind: "images"`. There's no need to list the filenames.

```bash
mkdir -p public/decks/acme-resort
cp ~/Desktop/slides/*.jpg public/decks/acme-resort/
```

```ts
{
  slug: "acme-resort",
  title: "Acme Resort — Concept Review",
  description: "Design review deck",
  kind: "images",
},
```

Slides are ordered by filename, sorted the way a human reads: `slide-2.jpg` comes
before `slide-10.jpg`. If the filenames don't give the right order, set it
explicitly:

```ts
{
  slug: "acme-resort",
  // ...
  kind: "images",
  order: ["cover.jpg", "site-plan.jpg", "elevations.jpg"],
},
```

Supported: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`.

## What the viewer does

PDF decks render in a full-screen viewer with a Download button — the browser's
own PDF controls handle paging.

Image decks show one slide at a time, letterboxed on a near-black background so
nothing is cropped. Arrow keys, space, and Page Up/Down page through it; so do the
on-screen arrows, clicking the left or right half of the screen, and swiping on
mobile. Home and End jump to the first and last slide. There's a slide counter and
a button to download the current slide. Only the current slide and its neighbours
load, so a long deck doesn't pull down every image up front.

## Removing a deck

Delete its entry from `lib/decks.ts` and delete `public/decks/<slug>/`, then push.
The URL starts returning 404. Removing just the registry entry is enough to kill
the page, but the files stay downloadable at their direct path until you delete
them too.

## Notes

- **Any deck URL is public to anyone who has the link.** There's no login. Vercel's
  free plan can't password-protect a production URL — that needs a Pro plan plus
  the $150/month Advanced Deployment Protection add-on. Treat these links as
  unguessable, not private, and take decks down when they're done with.
- `robots.txt` disallows everything and every deck sends `noindex`, so decks
  shouldn't turn up in search results.
- Unregistered slugs 404 rather than rendering, so URLs can't be probed.
- Git holds every deck forever. The Big Cypress PDF alone is 64 MB, and GitHub
  refuses individual files over 100 MB — compress large decks before committing.
- To hand this workflow to someone outside the repo, send them
  [`NEW-DECK-PROMPT.md`](./NEW-DECK-PROMPT.md) instead. It builds a standalone deck
  on their own Vercel account without touching this project.
