"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BiCalendar, BiChevronLeft, BiChevronRight, BiMap, BiX } from "react-icons/bi";
import type { PhotoType } from "@/types";

function aspectRatio(photo: PhotoType) {
  const ratio = photo.dimensions?.aspectRatio;
  if (ratio && Number.isFinite(ratio) && ratio > 0) return ratio;
  const { width, height } = photo.dimensions ?? {};
  return width && height ? width / height : 0.8;
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function PhotoAtlas({ photos }: { photos: PhotoType[] }) {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const isOpen = activeIndex !== null;

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          photos
            .map((photo) => photo.category)
            .filter(
              (item): item is NonNullable<PhotoType["category"]> => Boolean(item),
            ),
        ),
      ),
    [photos],
  );
  const categoryOptions = ["All", ...categories];
  const visiblePhotos = useMemo(
    () =>
      photos.filter(
        (photo) =>
          category === "All" || photo.category === category,
      ),
    [category, photos],
  );
  const selectedPhoto = activeIndex === null ? null : visiblePhotos[activeIndex];

  const closeViewer = useCallback(() => setActiveIndex(null), []);
  const navigateViewer = useCallback(
    (direction: number) => {
      setActiveIndex((index) => {
        if (index === null || visiblePhotos.length < 2) return index;
        return (index + direction + visiblePhotos.length) % visiblePhotos.length;
      });
    },
    [visiblePhotos.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateViewer(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateViewer(1);
      }
      if (event.key === "Tab") {
        const focusable = viewerRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], input:not([disabled])",
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [closeViewer, isOpen, navigateViewer]);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="atlas-kicker">Browse the collection</p>
          <p className="mt-2 atlas-mono text-xs text-[var(--atlas-muted)]" aria-live="polite">
            {visiblePhotos.length} {visiblePhotos.length === 1 ? "frame" : "frames"}
          </p>
        </div>
        <div className="atlas-filter-row !mb-0" role="group" aria-label="Filter photos by category">
          {categoryOptions.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item);
                setActiveIndex(null);
              }}
              className="atlas-filter-button"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {visiblePhotos.length ? (
        <div className="atlas-photo-grid" aria-live="polite">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo._id}
              type="button"
              className="atlas-photo-tile"
              style={{ aspectRatio: aspectRatio(photo) }}
              onClick={(event) => {
                returnFocusRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`View ${photo.title}, image ${index + 1} of ${visiblePhotos.length}`}
            >
              <Image
                src={photo.imageUrl}
                alt={photo.title}
                fill
                sizes="(max-width: 760px) 50vw, 30vw"
                placeholder={photo.blurDataURL ? "blur" : "empty"}
                blurDataURL={photo.blurDataURL || undefined}
              />
              <span className="atlas-photo-label">
                <span className="block font-bold">{photo.title}</span>
                {photo.location || photo.category ? (
                  <span className="mt-1 block text-[10px] text-white/75">
                    {photo.location || photo.category}
                  </span>
                ) : null}
              </span>
              {photo.featured ? (
                <span className="absolute right-2 top-2 rounded-full bg-[var(--atlas-citron)] px-2 py-1 atlas-mono text-[9px] font-bold text-[#10373c]">
                  FEATURED
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : (
        <div className="border-y border-[var(--atlas-line)] py-14 text-center">
          <p className="atlas-display text-3xl">This shelf is empty.</p>
          <p className="mt-2 text-sm text-[var(--atlas-muted)]">
            Pick another category or publish a new image from Studio.
          </p>
          <button type="button" className="atlas-button mt-5" onClick={() => setCategory("All")}>
            View every frame
          </button>
        </div>
      )}

      {selectedPhoto ? (
        <div
          ref={viewerRef}
          className="atlas-photo-viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const end = event.changedTouches[0]?.clientX;
            if (start !== null && end !== undefined && Math.abs(start - end) > 60) {
              navigateViewer(start > end ? 1 : -1);
            }
            touchStart.current = null;
          }}
        >
          <span className="absolute left-4 top-4 atlas-mono text-xs text-white/70 sm:left-8 sm:top-8">
            {String((activeIndex ?? 0) + 1).padStart(2, "0")} / {String(visiblePhotos.length).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-2xl transition hover:bg-white/10 sm:right-8 sm:top-8"
            onClick={closeViewer}
            aria-label="Close photo viewer"
          >
            <BiX />
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-2xl transition hover:bg-white/10 max-sm:absolute max-sm:left-3 max-sm:top-[40%]"
            onClick={() => navigateViewer(-1)}
            aria-label="Previous photo"
          >
            <BiChevronLeft />
          </button>
          <div className="atlas-viewer-image">
            <Image
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.title}
              fill
              sizes="90vw"
              priority
              className="select-none object-contain"
              draggable={false}
            />
          </div>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-2xl transition hover:bg-white/10 max-sm:absolute max-sm:right-3 max-sm:top-[40%]"
            onClick={() => navigateViewer(1)}
            aria-label="Next photo"
          >
            <BiChevronRight />
          </button>
          <div className="atlas-viewer-caption absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/20 pt-4 sm:inset-x-8 sm:bottom-7">
            <div>
              <h2 className="atlas-display text-3xl">{selectedPhoto.title}</h2>
              {selectedPhoto.description ? (
                <p className="mt-2 max-w-2xl text-sm text-white/70">{selectedPhoto.description}</p>
              ) : null}
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-white/65">
                {selectedPhoto.location ? <span className="inline-flex items-center gap-1"><BiMap />{selectedPhoto.location}</span> : null}
                {formatDate(selectedPhoto.takenAt) ? <time dateTime={selectedPhoto.takenAt} className="inline-flex items-center gap-1"><BiCalendar />{formatDate(selectedPhoto.takenAt)}</time> : null}
              </div>
            </div>
            {selectedPhoto.category ? (
              <span className="atlas-mono text-[10px] text-[var(--atlas-citron)]">
                {selectedPhoto.category}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
