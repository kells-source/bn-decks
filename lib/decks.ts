import fs from "node:fs";
import path from "node:path";

/**
 * Server-only. Reads from `public/decks/` at build time, so never import this
 * from a Client Component — pass the resolved values down as props instead.
 */

type DeckBase = {
  /** URL segment: bn-decks.vercel.app/<slug> */
  slug: string;
  /** Browser tab title and link-preview title. */
  title: string;
  description: string;
};

export type Deck = DeckBase &
  (
    | { kind: "pdf" }
    | {
        kind: "images";
        /** Optional per-deck override; defaults to natural filename order. */
        order?: string[];
      }
  );

/**
 * Every deck served by this app. A slug that isn't listed here 404s — see
 * `dynamicParams` in `app/[deck]/page.tsx`.
 *
 * PDF decks expect `public/decks/<slug>/deck.pdf`.
 * Image decks expect `public/decks/<slug>/` to contain the slide images.
 */
export const decks: Deck[] = [
  {
    slug: "big-cypress",
    title: "Seminole Big Cypress — Design Additions 2026",
    description: "Design review deck",
    kind: "pdf",
  },
];

/** Where `/` sends people. Keeps links shared before per-deck routes working. */
export const defaultDeckSlug = "big-cypress";

export function getDeck(slug: string): Deck | undefined {
  return decks.find((deck) => deck.slug === slug);
}

export function pdfPath(slug: string): string {
  return `/decks/${slug}/deck.pdf`;
}

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
]);

// Sorts the way a human reads: slide2 before slide10, not slide10 before slide2.
const naturalOrder = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

/**
 * Slide URLs for an image deck, in display order. Returns `[]` if the folder is
 * missing or holds no images, which the page turns into a 404.
 */
export function getSlides(deck: Deck): string[] {
  if (deck.kind !== "images") return [];

  const dir = path.join(process.cwd(), "public", "decks", deck.slug);

  let filenames: string[];
  try {
    filenames = fs.readdirSync(dir);
  } catch {
    return [];
  }

  const images = filenames.filter((name) =>
    IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()),
  );

  // An explicit `order` wins, and silently drops names that aren't on disk.
  const ordered = deck.order
    ? deck.order.filter((name) => images.includes(name))
    : images.sort(naturalOrder.compare);

  return ordered.map((name) => `/decks/${deck.slug}/${name}`);
}
