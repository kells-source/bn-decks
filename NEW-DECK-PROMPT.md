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

## A note on privacy

The prompt makes Claude stop and ask whether the slides are confidential *before* it
deploys, because the answer is awkward: on Vercel's free Hobby plan the production URL
is always publicly accessible. Hobby only offers Vercel Authentication with Standard
Protection, which covers preview URLs and leaves the production domain open.

Real access control on a live deck means a **Pro plan plus the Advanced Deployment
Protection add-on at $150/month** (password protection / private production
deployments), with a 30-day minimum before you can cancel. Not worth it for a deck.

Practical free options, in the order they usually make sense:

1. **Unguessable URL** — don't index it, don't share it beyond the client. This is
   what bn-decks relies on today. Obscurity, not security.
2. **`robots.txt` + `noindex`** — keeps it out of search results. Doesn't stop anyone
   holding the link.
3. **Give it an end date.** Decide up front how long it needs to be up, then set a
   calendar reminder to take it down. The prompt asks for this and has Claude write
   the date and the one takedown command into the project README, so the reminder has
   somewhere to point. No automation, nothing to maintain — just a date and a nudge.

If someone needs a genuinely gated deck, route it through you rather than having them
solve it on their own Vercel account.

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

**6. Ask me about privacy before you deploy anything**

Once this is deployed, anyone who has the link can see it. A Vercel URL on the free
plan is public and is not password protected, and search engines can find it.

So before you deploy, ask me directly: are these slides confidential? If I say yes,
don't deploy — tell me my options and wait. Properly locking down a live Vercel URL
is a paid add-on and it's expensive, so the realistic answers are more likely: keep
the URL long and unguessable and don't share it beyond the client, take the deck down
once they've seen it, or check with Kells before going ahead.

Also ask whether I want the deck hidden from search engines. If yes, add a
`robots.txt` that disallows everything and a `noindex` meta tag. That's free, and it
doesn't stop anyone with the link — be clear with me about that difference.

Then ask me how long the deck needs to stay up — a week, a month, indefinitely. If I
give you a date, work out the actual calendar date, put it at the top of the README
along with the single command that takes the deck down, and remind me at the end to
set a calendar reminder for that date. Don't build any automation for this; a date and
a reminder is all I want.

**7. Deploy it**

Deploy to Vercel using the Vercel CLI. I may not have an account, and I'm probably
not logged in — handle that one step at a time. If there's a login I have to complete
myself in a browser, tell me plainly and wait for me.

When it's done, give me the public URL, and confirm you actually loaded it and the
slides appear.

**8. Tell me how to update it**

Write a short `README.md` in the project in plain language: how to add a slide,
replace a slide, reorder slides, redeploy, and take the whole thing down. Put the
takedown date at the top if I gave you one. Assume I will have forgotten all of this
by next month.

Ask me anything you need instead of guessing — especially about slide order.
