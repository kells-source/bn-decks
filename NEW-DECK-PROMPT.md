# Prompt: build a new image deck

Send this to whoever is building a deck. They don't need access to this repo — the
prompt scaffolds a standalone project on their own machine and deploys it to their
own Vercel account.

## Before they start

- **Node.js 20 or newer** — check with `node -v`
- **Claude Code** installed — https://claude.com/claude-code
- **A free Vercel account** — https://vercel.com/signup (Claude can walk them
  through signup if they don't have one yet)
- **All the slide images in one folder**, named so the order is obvious
  (`01.jpg`, `02.jpg`, … — not `final_v3_REAL.jpg`)

## How they use it

1. Open a terminal, `cd` to anywhere they want the project to live, run `claude`
2. Paste everything below the line
3. Replace `<PATH TO MY IMAGES>` with the actual folder — dragging the folder onto
   the terminal window pastes its path

---

I want to build a shareable slide deck website from a folder of images, then deploy it
so I can send someone a link. I'm not a developer — walk me through anything you need
from me and tell me exactly what to click.

**My images are here:** `<PATH TO MY IMAGES>`

Before you write any code, read the Next.js docs bundled inside the project at
`node_modules/next/dist/docs/` — start with `01-app/index.md` and
`01-app/01-getting-started/12-images.md`. The installed version of Next.js has
breaking changes from what you may remember, so trust those docs over your training
data.

Then do this:

**1. Set up the project**

Create a new Next.js app in its own new folder — App Router, TypeScript, Tailwind.
Don't modify anything else on my machine or in my images folder.

**2. Bring in the slides**

Copy the images into `public/slides/`. Leave my originals untouched.

Order matters. Sort them the way a human would, not the way a computer does —
`slide2.jpg` comes before `slide10.jpg`. If the filenames don't clearly imply an
order, show me the order you inferred and ask me to confirm before you continue.

Tell me the total size of the images. If it's over about 100 MB, stop and tell me
before going further — ask whether to compress them and how much quality that costs.

**3. Build the viewer**

Here's the look I'm going for: **https://bn-decks.vercel.app** — same feel, but mine
shows images one slide at a time instead of a PDF.

Full-screen, dark, no browser chrome, and it has to work on a phone:

- One slide at a time, filling the screen on a near-black background. Letterboxed to
  fit — never cropped, never stretched.
- Navigation: left/right arrow keys, on-screen prev/next arrows, click or tap the
  right half of the screen to advance and the left half to go back, and swipe on
  mobile.
- A small slide counter in a corner, like `4 / 21`.
- Preload the next slide so paging through feels instant.
- No login, no analytics, no cookie banner, no nav bar.

Ask me whether I want a download button, and if so whether it should download the one
slide on screen or all of them.

**4. Title it**

Ask me what the deck is called and who it's for. Set the browser tab title, and set
the link-preview (Open Graph) title, description, and image so it looks right when I
paste the URL into an email or Slack. Use the first slide as the preview image.

**5. Show me before deploying**

Run it locally and give me the localhost URL. Wait for me to say it looks right
before you deploy anything.

**6. Deploy it**

Deploy to Vercel using the Vercel CLI. I may not have an account, and I'm probably
not logged in — handle that one step at a time. If there's a login I have to complete
myself in a browser, tell me plainly and wait for me.

When it's done, give me the public URL, and confirm you actually loaded it and the
slides appear.

**7. Tell me how to update it**

Write a short `README.md` in the project in plain language: how to add a slide,
replace a slide, reorder slides, and redeploy. Assume I will have forgotten all of
this by next month.

Ask me anything you need instead of guessing — especially about slide order.
