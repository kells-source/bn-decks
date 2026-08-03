"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import DownloadButton from "./download-button";

const SWIPE_THRESHOLD_PX = 50;

export default function ImageDeck({
  slides,
  title,
}: {
  slides: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      setIndex((current) =>
        Math.min(Math.max(current + delta, 0), slides.length - 1),
      );
    },
    [slides.length],
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      switch (event.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          event.preventDefault();
          go(1);
          break;
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          go(-1);
          break;
        case "Home":
          event.preventDefault();
          setIndex(0);
          break;
        case "End":
          event.preventDefault();
          setIndex(slides.length - 1);
          break;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, slides.length]);

  function onTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function onTouchEnd(event: React.TouchEvent) {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;

    const travelled = event.changedTouches[0].clientX - startX;
    if (Math.abs(travelled) > SWIPE_THRESHOLD_PX) {
      go(travelled < 0 ? 1 : -1);
    }
  }

  const atStart = index === 0;
  const atEnd = index === slides.length - 1;

  return (
    <div
      className="relative w-full h-screen bg-zinc-900 select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/*
        Only the current slide and its immediate neighbours are mounted, so the
        next slide is already decoded when you page forward without loading all
        of them up front.
      */}
      {slides.map((slide, slideIndex) =>
        Math.abs(slideIndex - index) <= 1 ? (
          <Image
            key={slide}
            src={slide}
            alt={`${title} — slide ${slideIndex + 1} of ${slides.length}`}
            fill
            sizes="100vw"
            priority={slideIndex === index}
            className={`object-contain transition-opacity duration-150 ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null,
      )}

      {/* Tap targets: right half advances, left half goes back. */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        disabled={atStart}
        className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-w-resize disabled:cursor-default"
      />
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        disabled={atEnd}
        className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-e-resize disabled:cursor-default"
      />

      <DownloadButton href={slides[index]} label="Download slide" />

      <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-md bg-black/40 px-3 py-1 text-xs font-medium tabular-nums text-white/80 backdrop-blur-sm">
        {index + 1} / {slides.length}
      </div>

      <Arrow direction="left" onClick={() => go(-1)} disabled={atStart} />
      <Arrow direction="right" onClick={() => go(1)} disabled={atEnd} />
    </div>
  );
}

function Arrow({
  direction,
  onClick,
  disabled,
}: {
  direction: "left" | "right";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Previous slide" : "Next slide"}
      className={`absolute top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white/70 backdrop-blur-sm transition-opacity hover:bg-black/50 hover:text-white disabled:pointer-events-none disabled:opacity-0 ${
        direction === "left" ? "left-4" : "right-4"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline
          points={direction === "left" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"}
        />
      </svg>
    </button>
  );
}
