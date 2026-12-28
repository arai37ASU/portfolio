"use client";

import Image from "next/image";
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from "react";
import type { StackPhoto } from "@content/community";
import { withBase } from "@/lib/path";

const LEAVE_MS = 240; // how long a card slides clear before it changes place in the stack
const SWIPE_PX = 60;
const TAP_PX = 6;

type Leaving = { card: number; side: 1 | -1 };

// A stack of photos. Swipe or tap the top one to send it to the back, or open them all at once.
export function PhotoStack({ title, photos }: { title: string; photos: StackPhoto[] }) {
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const timer = useRef<number>(undefined);
  const drag = useRef<{ x: number; card: HTMLElement; moved: boolean } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = photos.length;
  const name = title.toLowerCase();

  useEffect(() => () => clearTimeout(timer.current), []);

  // Either way a card slides out to the side first, so it never jumps through the others.
  function move(step: 1 | -1, side: 1 | -1) {
    if (count < 2 || leaving) return;
    const next = (top + step + count) % count;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setTop(next);
    setLeaving({ card: step === 1 ? top : next, side });
    timer.current = window.setTimeout(() => {
      setTop(next);
      setLeaving(null);
    }, LEAVE_MS);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (count < 2 || leaving || event.button !== 0 || !event.isPrimary) return;
    const card = event.currentTarget.children[top] as HTMLElement;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, card, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const distance = event.clientX - drag.current.x;
    if (Math.abs(distance) > TAP_PX) drag.current.moved = true;
    if (!drag.current.moved) return;
    drag.current.card.dataset.dragging = "";
    drag.current.card.style.setProperty("--drag", String(distance));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    if (!drag.current) return;
    const { x, card, moved } = drag.current;
    const distance = event.clientX - x;
    drag.current = null;
    delete card.dataset.dragging;
    card.style.removeProperty("--drag");
    if (cancelled) return;
    if (!moved) move(1, -1);
    else if (Math.abs(distance) > SWIPE_PX) move(1, distance > 0 ? 1 : -1);
  }

  return (
    <div className="stack" role="group" aria-label={`${title} photos`}>
      <div className="stack-bar data">
        {count > 1 && (
          <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`${count} photos, see all ${name}`}>
            <svg viewBox="0 0 14 14" width="14" height="14" fill="currentColor" aria-hidden="true">
              <rect width="6" height="6" rx="1.5" />
              <rect x="8" width="6" height="6" rx="1.5" />
              <rect y="8" width="6" height="6" rx="1.5" />
              <rect x="8" y="8" width="6" height="6" rx="1.5" />
            </svg>
            {count} photos
          </button>
        )}
      </div>

      <div
        className="stack-cards"
        data-many={count > 1 ? "" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={(event) => endDrag(event, true)}
      >
        {photos.map((photo, index) => {
          const place = (index - top + count) % count;
          const out = leaving?.card === index;
          return (
            <div
              key={photo.src}
              className="stack-card"
              data-out={out ? "" : undefined}
              aria-hidden={place !== 0}
              style={{ "--place": Math.min(place, 3), "--side": out ? leaving.side : 0, zIndex: count - place } as CSSProperties}
            >
              <Image
                src={withBase(photo.src)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                draggable={false}
                style={photo.focus ? { objectPosition: photo.focus } : undefined}
              />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <div className="stack-nav data">
            <button type="button" onClick={() => move(-1, 1)} aria-label={`Previous ${name} photo`}>&larr;</button>
            <span aria-live="polite">{top + 1} / {count}</span>
            <button type="button" onClick={() => move(1, -1)} aria-label={`Next ${name} photo`}>&rarr;</button>
          </div>

          <dialog
            ref={dialog}
            className="stack-all"
            aria-label={`All ${name} photos`}
            data-lenis-prevent=""
            onClick={(event) => {
              if (!(event.target as HTMLElement).closest("img, button")) dialog.current?.close();
            }}
          >
            <div className="stack-all-head">
              <h3>{title}</h3>
              <button type="button" className="data" onClick={() => dialog.current?.close()}>Close</button>
            </div>
            <div className="stack-all-grid">
              {photos.map((photo) => (
                <Image key={photo.src} src={withBase(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} />
              ))}
            </div>
          </dialog>
        </>
      )}
    </div>
  );
}
