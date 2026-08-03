import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { decks, getDeck, getSlides, pdfPath } from "@/lib/decks";
import DownloadButton from "./download-button";
import ImageDeck from "./image-deck";

// Only the slugs in the registry resolve. Anything else 404s rather than being
// rendered on demand, so unknown slugs can't be probed.
export const dynamicParams = false;

export function generateStaticParams() {
  return decks.map((deck) => ({ deck: deck.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ deck: string }>;
}): Promise<Metadata> {
  const { deck: slug } = await params;
  const deck = getDeck(slug);
  if (!deck) return {};

  const previewImage = deck.kind === "images" ? getSlides(deck)[0] : undefined;

  return {
    title: deck.title,
    description: deck.description,
    openGraph: {
      title: deck.title,
      description: deck.description,
      images: previewImage ? [previewImage] : undefined,
    },
    // Client decks live on a public URL — keep them out of search results.
    robots: { index: false, follow: false },
  };
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deck: string }>;
}) {
  const { deck: slug } = await params;
  const deck = getDeck(slug);
  if (!deck) notFound();

  if (deck.kind === "pdf") {
    const src = pdfPath(deck.slug);
    return (
      <div className="relative w-full h-screen bg-zinc-900">
        <DownloadButton href={src} />
        <iframe src={src} className="w-full h-full border-0" title={deck.title} />
      </div>
    );
  }

  const slides = getSlides(deck);
  // An image deck with no images on disk is a mistake, not an empty deck.
  if (slides.length === 0) notFound();

  return <ImageDeck slides={slides} title={deck.title} />;
}
