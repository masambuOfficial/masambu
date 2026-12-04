import Image from "next/image";
import type { ReactNode } from "react";

/** Building blocks shared by the /projects case study pages. */

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-8 text-sm font-normal uppercase tracking-[0.18em] text-muted">
      {children}
    </p>
  );
}

/** Section intro: label and heading on the left, body text on the right. */
export function Story({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
      <div>
        <Label>{label}</Label>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="space-y-4 leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/** A full-length page capture in a browser window that scrolls inside. */
export function BrowserShot({
  src,
  width,
  height,
  url,
  alt,
  caption,
  priority,
  className = "mt-10",
}: {
  src: string;
  width: number;
  height: number;
  /** Shown in the address bar. */
  url: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="flex items-center gap-3 border-b border-line bg-line/30 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
          </span>
          <span className="flex-1 truncate rounded-full bg-background/60 px-3 py-1 text-center font-mono text-xs text-muted">
            {url}
          </span>
        </div>
        <div
          tabIndex={0}
          aria-label={`${alt}: scroll to view`}
          className="h-[min(70vh,560px)] overflow-y-auto overscroll-contain focus:outline-none"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted">
        <span>{caption}</span>
        <span aria-hidden>Scroll inside to explore ↓</span>
      </figcaption>
    </figure>
  );
}

/** Closing call to action. */
export function Cta({
  title,
  text,
  email,
  subject,
  button,
}: {
  title: string;
  text: string;
  email: string;
  subject: string;
  button: string;
}) {
  return (
    <section className="border-t border-line py-20">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-xl text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
          className="inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          {button}
        </a>
        <a
          href="/website-quote"
          className="inline-block rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
        >
          Get a website quote ↗
        </a>
      </div>
    </section>
  );
}
