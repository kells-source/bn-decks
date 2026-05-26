# BN Decks

Shareable client deck viewer. Each deployment serves a single PDF at a public URL.

## How to send a new deck

1. **Clone the repo** (first time only)
   ```bash
   git clone https://github.com/kells-source/bn-decks.git
   cd bn-decks
   ```

2. **Replace the PDF**
   - Rename your PDF file to `deck.pdf`
   - Drop it into the `public/` folder, replacing the existing file

3. **Commit and push**
   ```bash
   git add public/deck.pdf
   git commit -m "update deck: [client name]"
   git push
   ```

4. **Share the link**
   - Vercel auto-deploys on push (takes ~1 min)
   - Send the client: **https://bn-decks.vercel.app**

That's it. The client gets a full-screen viewer with a Download button — no login required.
