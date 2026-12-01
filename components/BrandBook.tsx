"use client";

import Image from "next/image";
import { BookOpen, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

type Book = { pages: string[]; title: string; open: (page?: number) => void };
const BookContext = createContext<Book | null>(null);

function useBook() {
  const book = useContext(BookContext);
  if (!book) throw new Error("Wrap this in <BrandBookProvider>.");
  return book;
}

/**
 * Holds one flipbook for everything inside it. Any <BrandBook> or <OpenBook>
 * within opens the same book, optionally at a given page.
 */
export function BrandBookProvider({
  pages,
  title,
  children,
}: {
  /** Page image paths, in reading order. */
  pages: string[];
  /** Used for the dialog label and image alt text. */
  title: string;
  children: ReactNode;
}) {
  const [start, setStart] = useState<number | null>(null);
  const open = useCallback((page = 0) => setStart(page), []);

  return (
    <BookContext.Provider value={{ pages, title, open }}>
      {children}
      {/* Portalled to <body>: an animated (transformed) ancestor would otherwise trap position: fixed. */}
      {start !== null &&
        createPortal(
          <Viewer pages={pages} title={title} start={start} onClose={() => setStart(null)} />,
          document.body,
        )}
    </BookContext.Provider>
  );
}

/** Makes its children (e.g. an image) open the book at `page` (0-based). */
export function OpenBook({
  page,
  label,
  children,
}: {
  page: number;
  label: string;
  children: ReactNode;
}) {
  const { open } = useBook();
  return (
    <button
      type="button"
      onClick={() => open(page)}
      aria-label={label}
      className="group relative block w-full cursor-zoom-in text-left"
    >
      {children}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/35">
        <span className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" aria-hidden />
          View in brand guide
        </span>
      </span>
    </button>
  );
}

/** Width / height of one page. */
const PAGE_RATIO = 1404 / 993;
const FLIP_MS = 700;

const DESKTOP = "(min-width: 768px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );

/** Book spreads: the cover sits alone on the right, then pages pair up. */
function toSpreads(n: number): [number | null, number | null][] {
  const out: [number | null, number | null][] = [[null, 0]];
  for (let i = 1; i < n; i += 2) out.push([i, i + 1 < n ? i + 1 : null]);
  return out;
}

/** Opens the book from the cover. "card" shows the cover as a book; "button" is a pill. */
export default function BrandBook({ variant = "card" }: { variant?: "card" | "button" }) {
  const { pages, title, open } = useBook();

  return (
    <>
      {variant === "card" ? (
        <button
          type="button"
          onClick={() => open(0)}
          className="group block w-full max-w-md text-left"
        >
          <div className="relative transition-transform duration-500 [transform:perspective(1200px)_rotateY(-8deg)] group-hover:[transform:perspective(1200px)_rotateY(-2deg)]">
            <div className="relative overflow-hidden rounded-r-md shadow-[12px_16px_40px_rgba(0,0,0,0.55)]" style={{ aspectRatio: PAGE_RATIO }}>
              <Image src={pages[0]} alt={`${title}, cover`} fill sizes="448px" className="object-cover" />
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 to-transparent" />
            </div>
          </div>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity group-hover:opacity-80">
            <BookOpen className="size-4" aria-hidden />
            Flip through the brand guide · {pages.length} pages
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => open(0)}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
        >
          <BookOpen className="size-4" aria-hidden />
          Open the brand guide
        </button>
      )}
    </>
  );
}

function Viewer({
  pages,
  title,
  start,
  onClose,
}: {
  pages: string[];
  title: string;
  start: number;
  onClose: () => void;
}) {
  const desktop = useDesktop();
  const spreads = toSpreads(pages.length);

  // Spread 0 is the cover alone; after that pages pair up as [1,2], [3,4]…
  const [spread, setSpread] = useState(start === 0 ? 0 : Math.floor((start + 1) / 2));
  const [flip, setFlip] = useState<1 | -1 | null>(null);
  const [page, setPage] = useState(start);
  const [slide, setSlide] = useState<1 | -1>(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const canPrev = desktop ? spread > 0 : page > 0;
  const canNext = desktop ? spread < spreads.length - 1 : page < pages.length - 1;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (desktop) {
        if (flip !== null) return;
        const target = spread + dir;
        if (target < 0 || target >= spreads.length) return;
        setFlip(dir);
      } else {
        const target = page + dir;
        if (target < 0 || target >= pages.length) return;
        setSlide(dir);
        setPage(target);
      }
    },
    [desktop, flip, spread, spreads.length, page, pages.length],
  );

  const endFlip = () => {
    if (flip === null) return;
    setSpread((s) => s + flip);
    setFlip(null);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Which pages sit underneath, and which two faces the turning leaf carries.
  const cur = spreads[spread];
  let left = cur[0];
  let right = cur[1];
  let front: number | null = null;
  let back: number | null = null;
  if (flip === 1) {
    const next = spreads[spread + 1];
    right = next[1];
    front = cur[1];
    back = next[0];
  } else if (flip === -1) {
    const prev = spreads[spread - 1];
    left = prev[0];
    front = cur[0];
    back = prev[1];
  }

  const shown = desktop ? cur.filter((p): p is number => p !== null) : [page];
  const counter =
    shown.length === 2 ? `Pages ${shown[0] + 1}–${shown[1] + 1}` : `Page ${shown[0] + 1}`;

  // Neighbouring spreads, preloaded so turns never show a blank page.
  const preload = desktop
    ? [...(spreads[spread + 1] ?? []), ...(spreads[spread - 1] ?? [])]
    : [page + 1, page - 1];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm [animation:bb-fade_250ms_ease-out]"
      onClick={onClose}
    >
      <style>{`
        @keyframes bb-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes bb-fwd { from { transform: rotateY(0) } to { transform: rotateY(-180deg) } }
        @keyframes bb-back { from { transform: rotateY(0) } to { transform: rotateY(180deg) } }
        @keyframes bb-in-r { from { opacity: 0; transform: translateX(24px) } to { opacity: 1; transform: none } }
        @keyframes bb-in-l { from { opacity: 0; transform: translateX(-24px) } to { opacity: 1; transform: none } }
      `}</style>

      <div className="flex items-center justify-between px-5 py-4 text-sm text-white/70" onClick={(e) => e.stopPropagation()}>
        <span className="truncate">{title}</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-4">
        {desktop ? (
          <div
            className="relative [perspective:2800px]"
            style={{
              width: `min(92vw, calc((100vh - 170px) * ${PAGE_RATIO * 2}))`,
              aspectRatio: PAGE_RATIO * 2,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Leaf page={left} pages={pages} title={title} side="left" onClick={() => go(-1)} />
            <Leaf page={right} pages={pages} title={title} side="right" onClick={() => go(1)} />
            {left !== null && right !== null && (
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.28)_50%,rgba(0,0,0,0.18)_55%,transparent)]" />
            )}

            {flip !== null && (
              <div
                className="absolute top-0 h-full w-1/2 [transform-style:preserve-3d]"
                style={{
                  left: flip === 1 ? "50%" : 0,
                  transformOrigin: flip === 1 ? "left center" : "right center",
                  animation: `${flip === 1 ? "bb-fwd" : "bb-back"} ${FLIP_MS}ms cubic-bezier(.645,.045,.355,1) forwards`,
                }}
                onAnimationEnd={endFlip}
              >
                <Face page={front} pages={pages} title={title} shade={flip === 1 ? "left" : "right"} />
                <Face page={back} pages={pages} title={title} shade={flip === 1 ? "right" : "left"} flipped />
              </div>
            )}
          </div>
        ) : (
          <div
            key={page}
            className="relative w-full overflow-hidden shadow-2xl"
            style={{ aspectRatio: PAGE_RATIO, animation: `${slide === 1 ? "bb-in-r" : "bb-in-l"} 300ms ease-out` }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            }}
          >
            <Image src={pages[page]} alt={`${title}, page ${page + 1}`} fill sizes="92vw" className="object-cover" priority />
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 px-5 py-5 text-sm text-white/70" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={!canPrev}
          aria-label="Previous page"
          className="rounded-full border border-white/20 p-2 transition-colors hover:border-white disabled:opacity-30"
        >
          <ChevronLeft className="size-5" />
        </button>
        <span className="min-w-28 text-center tabular-nums">
          {counter} of {pages.length}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={!canNext}
          aria-label="Next page"
          className="rounded-full border border-white/20 p-2 transition-colors hover:border-white disabled:opacity-30"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="hidden" aria-hidden>
        {preload
          .filter((p): p is number => p !== null && p >= 0 && p < pages.length)
          .map((p) => (
            <Image key={p} src={pages[p]} alt="" width={1404} height={993} loading="eager" />
          ))}
      </div>
    </div>
  );
}

function Leaf({
  page,
  pages,
  title,
  side,
  onClick,
}: {
  page: number | null;
  pages: string[];
  title: string;
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      onClick={onClick}
      className={`absolute top-0 h-full w-1/2 ${side === "left" ? "left-0 cursor-w-resize" : "left-1/2 cursor-e-resize"}`}
    >
      <Face page={page} pages={pages} title={title} shade={side === "left" ? "right" : "left"} />
    </button>
  );
}

function Face({
  page,
  pages,
  title,
  shade,
  flipped,
}: {
  page: number | null;
  pages: string[];
  title: string;
  /** Edge nearest the spine, which gets a soft shadow. */
  shade: "left" | "right";
  flipped?: boolean;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
      style={flipped ? { transform: "rotateY(180deg)" } : undefined}
    >
      {page !== null && (
        <>
          <Image
            src={pages[page]}
            alt={`${title}, page ${page + 1}`}
            fill
            sizes="46vw"
            loading="eager"
            className="object-cover"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 w-10 ${
              shade === "left" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"
            } from-black/20 to-transparent`}
          />
        </>
      )}
    </div>
  );
}
