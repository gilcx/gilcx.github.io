"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Zoom = { scale: number; tx: number; ty: number };

const FIT: Zoom = { scale: 1, tx: 0, ty: 0 };
const CLICK_ZOOM = 2.5;
const MAX_ZOOM = 6;
const DRAG_THRESHOLD = 5;

type ZoomImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  imgClassName?: string;
  /** Replaces the trigger button's default classes (e.g. flex stretching in gallery grids). */
  buttonClassName?: string;
  barLabel?: string;
  ariaLabel: string;
  eager?: boolean;
};

/**
 * Image with a built-in lightbox: click to zoom in at the cursor, click
 * again to reset, wheel to zoom, drag to pan once zoomed. Cursor swaps
 * between the native magnifier-plus and magnifier-minus. Esc, backdrop
 * click, or the ✕ button closes.
 */
export function ZoomImage({
  src,
  alt,
  width,
  height,
  imgClassName = "h-auto w-full",
  buttonClassName = "block w-full cursor-zoom-in overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4",
  barLabel,
  ariaLabel,
  eager,
}: ZoomImageProps) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState<Zoom>(FIT);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; tx: number; ty: number; moved: boolean } | null>(null);

  const close = () => {
    setOpen(false);
    setZoom(FIT);
    setDragging(false);
  };

  // Esc closes; page scroll locks while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  /** Scale toward/away from a screen point so the point under the cursor stays put. */
  const zoomAt = (clientX: number, clientY: number, next: number) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    setZoom((current) => {
      const scale = Math.min(Math.max(next, 1), MAX_ZOOM);
      if (scale === 1) return FIT;
      const ratio = scale / current.scale;
      return { scale, tx: dx - (dx - current.tx) * ratio, ty: dy - (dy - current.ty) * ratio };
    });
  };

  const onWheel = (event: React.WheelEvent) => {
    if (!open) return;
    const factor = event.deltaY < 0 ? 1.25 : 0.8;
    zoomAt(event.clientX, event.clientY, zoom.scale * factor);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    // object-contain can leave empty letterbox strips inside the image
    // element's own box. Clicks there are backdrop, not image: close the
    // viewer instead of toggling zoom.
    const img = event.currentTarget as HTMLImageElement;
    const rect = img.getBoundingClientRect();
    const imgAspect = width / height;
    const boxAspect = rect.width / rect.height;
    const contentW = boxAspect > imgAspect ? rect.height * imgAspect : rect.width;
    const contentH = boxAspect > imgAspect ? rect.height : rect.width / imgAspect;
    const insideContent =
      Math.abs(event.clientX - (rect.left + rect.width / 2)) <= contentW / 2 &&
      Math.abs(event.clientY - (rect.top + rect.height / 2)) <= contentH / 2;
    if (!insideContent) {
      close();
      return;
    }
    (event.target as Element).setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, tx: zoom.tx, ty: zoom.ty, moved: false };
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      state.moved = true;
      setDragging(true);
    }
    if (state.moved && zoom.scale > 1) {
      setZoom((current) => ({ ...current, tx: state.tx + dx, ty: state.ty + dy }));
    }
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const state = drag.current;
    drag.current = null;
    setDragging(false);
    if (state && !state.moved) {
      // A click (not a drag): toggle zoom in at the cursor, or reset.
      if (zoom.scale === 1) zoomAt(event.clientX, event.clientY, CLICK_ZOOM);
      else zoomAt(event.clientX, event.clientY, 1);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ariaLabel}
        className={buttonClassName}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          className={imgClassName}
        />
        {barLabel && (
          <span className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-sm font-medium text-accent">
            {barLabel} <span aria-hidden="true">＋</span>
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgb(10_8_20/0.86)] backdrop-blur-[10px]"
        >
          <div
            ref={boxRef}
            onWheel={onWheel}
            onClick={(event) => {
              // Clicks that land on the box but not on the image (the visible
              // backdrop area) close the viewer; image clicks zoom/pan instead.
              if (event.target === event.currentTarget) close();
            }}
            className="flex h-full w-full items-center justify-center overflow-hidden p-4 min-[761px]:p-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              draggable={false}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{
                transform: `translate(${zoom.tx}px, ${zoom.ty}px) scale(${zoom.scale})`,
                transition: dragging ? "none" : "transform 0.25s ease",
              }}
              className={`max-h-full max-w-full touch-none object-contain select-none ${
                dragging ? "cursor-grabbing" : zoom.scale > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-[3px] border border-line bg-surface text-xl text-muted hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">✕</span>
          </button>
          <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-[3px] bg-surface-deep px-4 py-2 text-xs tracking-[0.06em] text-muted uppercase">
            {zoom.scale > 1 ? "Drag to pan · click to reset · scroll to zoom" : "Click to zoom · scroll to zoom · Esc to close"}
          </p>
        </div>
      )}
    </>
  );
}