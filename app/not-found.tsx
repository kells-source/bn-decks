export default function NotFound() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-2 bg-zinc-900 px-6 text-center">
      <p className="text-sm font-medium text-white">Deck not found</p>
      <p className="text-sm text-white/50">
        This link may have expired. Check with whoever sent it to you.
      </p>
    </div>
  );
}
