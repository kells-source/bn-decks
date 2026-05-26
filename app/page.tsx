export default function DeckViewer() {
  return (
    <div className="relative w-full h-screen bg-zinc-900">
      <a
        href="/deck.pdf"
        download
        className="absolute top-4 right-4 z-10 flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 backdrop-blur-sm transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download
      </a>
      <iframe
        src="/deck.pdf"
        className="w-full h-full border-0"
        title="Deck"
      />
    </div>
  );
}
