"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Mail } from "lucide-react";

/**
 * Opens a menu of ways to write the email: a pre-filled draft in Gmail,
 * Outlook or Yahoo Mail on the web, the device's own mail app (mailto), or
 * copying the address. A bare mailto link does nothing on devices with no
 * mail app set up, which is common on Windows, so web drafts come first.
 */
export default function EmailButton({
  email,
  subject = "",
  body = "",
  className,
  children,
}: {
  email: string;
  /** Pre-fills the draft's subject line. */
  subject?: string;
  /** Pre-fills the draft's body. */
  body?: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(t);
  }, [copied]);

  const to = encodeURIComponent(email);
  const su = encodeURIComponent(subject);
  const bo = encodeURIComponent(body);

  const services = [
    {
      label: "Gmail",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${bo}`,
    },
    {
      label: "Outlook",
      href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}&body=${bo}`,
    },
    {
      label: "Yahoo Mail",
      href: `https://compose.mail.yahoo.com/?to=${to}&subject=${su}&body=${bo}`,
    },
  ];

  const item =
    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-surface-2";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={className}
      >
        {children}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Email me with"
          className="absolute left-0 top-full z-20 mt-3 w-64 rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]"
        >
          <p className="px-3 pb-1 pt-2 text-xs text-muted">Write me an email with</p>
          {services.map((s) => (
            <a
              key={s.label}
              role="menuitem"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={item}
            >
              <Mail size={15} className="text-muted" />
              {s.label}
            </a>
          ))}
          <a
            role="menuitem"
            href={`mailto:${email}?subject=${su}&body=${bo}`}
            onClick={() => setOpen(false)}
            className={item}
          >
            <Mail size={15} className="text-muted" />
            My device&apos;s mail app
          </a>
          <div className="my-1 border-t border-line" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              navigator.clipboard?.writeText(email).then(
                () => setCopied(true),
                () => {},
              );
            }}
            className={item}
          >
            {copied ? (
              <Check size={15} className="text-accent" />
            ) : (
              <Copy size={15} className="text-muted" />
            )}
            <span className="truncate">{copied ? "Copied" : email}</span>
          </button>
        </div>
      )}
    </div>
  );
}
