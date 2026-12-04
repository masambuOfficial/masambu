import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrandBook, { BrandBookProvider, OpenBook } from "@/components/BrandBook";
import { BrowserShot, Label, Story } from "@/components/CaseStudy";
import { profile } from "@/lib/data";

const SLUG = "/projects/kafu-prime-cuts";
const IMG = "/images/kafu";
const BOOK_TITLE = "Kafu Prime Cuts brand guide";
/** The full brand guide, one image per page, opened in the flipbook. */
const bookPages = Array.from(
  { length: 20 },
  (_, i) => `${IMG}/book/page-${String(i + 1).padStart(2, "0")}.webp`,
);

export const metadata: Metadata = {
  title: "Kafu Prime Cuts — Brand Launch",
  description:
    "Case study: a complete brand launch for a Kampala butcher: visual identity, a street signpost, Instagram and Facebook management with photography and reels, and an online shop.",
  alternates: { canonical: SLUG },
  openGraph: {
    title: "Kafu Prime Cuts — Brand Launch — Masambu",
    description:
      "Identity, signage, social media and an online shop for a Kampala butcher, designed and run end to end.",
    url: SLUG,
    type: "article",
    images: [{ url: `${IMG}/snapshot.webp`, alt: "Kafu Prime Cuts brand applications" }],
  },
  twitter: { card: "summary_large_image", images: [`${IMG}/snapshot.webp`] },
};

/* ------------------------------------------------------------------ *
 * EDIT HERE. Sections with an empty image list show their text only,  *
 * so the page stays clean until you add the real photos.              *
 * Put files in /public/images/kafu/ and list them by file name.       *
 * ------------------------------------------------------------------ */

/** Only real, checkable numbers. Add reach / followers / posts from Meta insights. */
const stats = [
  { value: "3", label: "Logo concepts presented" },
  { value: "20", label: "Page brand guide" },
  { value: "2", label: "Social platforms run" },
  { value: "3", label: "Months of management included" },
];

/** Photos of the installed signpost (before/after works well). */
const signpostPhotos: Shot[] = [
  { src: "signpost-installed.webp", caption: "The signpost, installed on the building", width: 1600, height: 1200 },
  { src: "signpost-street.webp", caption: "Seen from the street", width: 1600, height: 870 },
];

/** Product photos you shot, and screenshots of the Instagram grid / posts. */
const socialPhotos: Shot[] = [
  // { src: "instagram-grid.webp", caption: "Instagram feed, Aug–Oct 2022" },
];

/** Reels on the Kafu Facebook page: the video URL and its shape (width / height). */
const reels: { href: string; ratio: string }[] = [
  { href: "https://www.facebook.com/kafuprimecuts/videos/572626897979199/", ratio: "267/476" },
  { href: "https://www.facebook.com/kafuprimecuts/videos/1121036141858391/", ratio: "1/1" },
];

const fbEmbed = (href: string) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false`;

/** Desktop and mobile screenshots of the online shop. */
const shopScreens: Shot[] = [];

/** Full-length homepage capture, shown in a scrollable browser frame. */
const shopHomepage = {
  src: "shop-homepage.webp",
  width: 1440,
  height: 2601,
  url: "kafuprimecuts.com",
  caption: "The homepage, captured March 2024. The site is no longer live.",
};

/** A short quote from the owner. Leave null to hide the section. */
const testimonial: { quote: string; name: string; role: string } | null = null;

/* ------------------------------------------------------------------ */

type Shot = {
  src: string;
  caption: string;
  /** Page in the brand guide this image comes from (1-based): clicking opens the book there. */
  page?: number;
  /** Pixel size, if not a brand-guide slide (1638 × 1158). */
  width?: number;
  height?: number;
};

const deliverables = [
  {
    phase: "01",
    title: "Visual identity",
    text: "Three logo concepts, the chosen mark, colour palette, typography and a 20-page brand guide covering print, signage, uniforms and stationery.",
  },
  {
    phase: "02",
    title: "Signage",
    text: "Designed and installed a physical signpost at the business, so the new brand was visible on the street from day one.",
  },
  {
    phase: "03",
    title: "Social media",
    text: "Set up and ran Instagram and Facebook: product photography, reels, graphic design, posting and answering customer inquiries.",
  },
  {
    phase: "04",
    title: "Online shop",
    text: "Designed and managed an e-commerce site with the full product range, prices, a cart and delivery or click-and-collect enquiries.",
  },
];

const palette = [
  { name: "Kafu Red", hex: "#C64134" },
  { name: "Cream", hex: "#F2E8BD" },
  { name: "Charcoal", hex: "#2E2E2E" },
];

const applications: Shot[] = [
  { src: "stationery.webp", caption: "Letterhead, envelopes, business cards and contracts", page: 14 },
  { src: "business-forms.webp", caption: "Purchase orders, invoices, receipts and staff IDs", page: 15 },
  { src: "uniforms.webp", caption: "Uniforms, caps and merchandise", page: 16 },
  { src: "billboards.webp", caption: "Billboards and street poles", page: 11 },
  { src: "pull-up-banners.webp", caption: "Pull-up banners", page: 17 },
  { src: "comms-templates.webp", caption: "Social and advertising templates", page: 9 },
];

function Figure({ shot, priority }: { shot: Shot; priority?: boolean }) {
  const image = (
    <Image
      src={`${IMG}/${shot.src}`}
      alt={shot.caption}
      width={shot.width ?? 1638}
      height={shot.height ?? 1158}
      priority={priority}
      sizes="(min-width: 1024px) 512px, 100vw"
      className="h-auto w-full"
    />
  );
  return (
    <figure>
      <div className="overflow-hidden border border-line">
        {shot.page ? (
          <OpenBook page={shot.page - 1} label={`${shot.caption}: open in the brand guide`}>
            {image}
          </OpenBook>
        ) : (
          image
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

function Gallery({ shots }: { shots: Shot[] }) {
  if (shots.length === 0) return null;
  return (
    <div className="mt-10 grid gap-8 sm:grid-cols-2">
      {shots.map((s) => (
        <Figure key={s.src} shot={s} />
      ))}
    </div>
  );
}

export default function KafuPrimeCutsPage() {
  const enquiry = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Brand launch enquiry",
  )}`;

  return (
    <BrandBookProvider pages={bookPages} title={BOOK_TITLE}>
    <div className="mx-auto max-w-5xl px-6">
      <header className="rise py-16 sm:py-24">
        <Link href="/#work" className="text-sm text-muted hover:text-foreground">
          ← Back to work
        </Link>
        <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Kafu Prime Cuts<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          A complete brand launch for Kafu Prime Cuts, a Kampala butcher
          since 1983: a new identity, a signpost on the street, three months
          of social media and an online shop, all designed and run end to end.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {["Brand identity", "Signage", "Photography", "Reels", "Social media", "E-commerce"].map(
            (t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {t}
              </span>
            ),
          )}
        </div>
        <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">Year</dt>
            <dd className="mt-1">2022</dd>
          </div>
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1">Designer, photographer, social &amp; web manager</dd>
          </div>
          <div>
            <dt className="text-muted">Timeline</dt>
            <dd className="mt-1">Identity Aug 2022 · Social Aug–Oct 2022</dd>
          </div>
        </dl>
        <div className="mt-10">
          <BrandBook variant="button" />
        </div>
      </header>

      <Figure
        shot={{ src: "snapshot.webp", caption: "The Kafu Prime Cuts identity across print, signage and merchandise", page: 19 }}
        priority
      />

      <dl className="grid grid-cols-2 gap-8 py-16 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="text-4xl font-semibold tracking-tight">{s.value}</dd>
            <dt className="mt-1 text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>

      <section className="border-t border-line py-16">
        <Label>What the client got</Label>
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {deliverables.map((d) => (
            <div key={d.phase} className="bg-background p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">{d.phase}</p>
              <h3 className="mt-6 font-medium">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Identity" title="A mark built around hope">
          <p>
            I developed three logo concepts for the owners to choose from. The
            selected mark became the source for the whole system: shapes taken
            from its construction give every asset an upward-facing curve, a
            visual cue for moving forward that matches the brand&apos;s ethos
            of hope.
          </p>
          <p>
            Bronzier, a bold rough-textured face, carries headlines and fits
            the meat trade; Gill Sans keeps body text clean and readable.
          </p>
        </Story>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <Figure shot={{ src: "logo-system.webp", caption: "The logo and its variations", page: 3 }} />
          <Figure shot={{ src: "logo-rationale.webp", caption: "The upward curve, drawn from the logo", page: 7 }} />
        </div>
        <div className="mt-10 grid grid-cols-3 gap-4">
          {palette.map((c) => (
            <div key={c.hex}>
              <div className="aspect-[3/2] border border-line" style={{ background: c.hex }} />
              <p className="mt-3 text-sm">{c.name}</p>
              <p className="font-mono text-xs text-muted">{c.hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Brand guide" title="One system, every surface">
          <p>
            The brand guide shows the identity applied across everything the
            business uses day to day, from receipts and staff IDs to uniforms,
            banners and billboards, so anyone producing material for Kafu
            keeps it consistent.
          </p>
        </Story>
        <div className="mt-12 flex justify-center">
          <BrandBook />
        </div>
        <Gallery shots={applications} />
      </section>

      <section className="border-t border-line py-16">
        <Story label="On the street" title="The signpost">
          <p>
            Beyond the guide, I designed and installed a physical signpost at
            the business: the new mark on a warm wood-finish panel in a steel
            frame, projecting from the building so it reads from both
            directions along the street.
          </p>
        </Story>
        <Gallery shots={signpostPhotos} />
      </section>

      <section className="border-t border-line py-16">
        <Story label="Social media" title="Three months on Instagram & Facebook">
          <p>
            From August to October 2022 I ran the brand&apos;s Instagram and
            Facebook: photographing the products, producing two reels, designing
            posts from the brand templates, publishing, and answering customer
            inquiries as they came in.
          </p>
        </Story>
        <Gallery shots={socialPhotos} />
        {reels.length > 0 && (
          <div className="mt-10 flex flex-wrap items-end gap-6">
            {reels.map((r, i) => (
              <figure key={r.href}>
                <iframe
                  src={fbEmbed(r.href)}
                  title={`Kafu Prime Cuts reel ${i + 1}`}
                  style={{ aspectRatio: r.ratio }}
                  className="h-[420px] max-w-full border border-line bg-line/30"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
                <figcaption className="mt-3 text-sm text-muted">
                  Reel {i + 1} ·{" "}
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    Watch on Facebook ↗
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-line py-16">
        <Story label="E-commerce" title="An online shop">
          <p>
            I designed the butchery&apos;s e-commerce site in the new brand: a
            product catalogue across beef, goat, lamb and chicken with prices
            in shillings, a cart, and delivery or click-and-collect enquiries.
            I kept products and prices up to date through the same three-month
            period.
          </p>
        </Story>
        <BrowserShot
          src={`${IMG}/${shopHomepage.src}`}
          width={shopHomepage.width}
          height={shopHomepage.height}
          url={shopHomepage.url}
          alt="The Kafu Prime Cuts online shop homepage"
          caption={shopHomepage.caption}
        />
        <Gallery shots={shopScreens} />
      </section>

      {testimonial && (
        <section className="border-t border-line py-16">
          <blockquote className="max-w-3xl text-2xl leading-snug tracking-tight sm:text-3xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-muted">
            {testimonial.name} · {testimonial.role}
          </p>
        </section>
      )}

      <section className="border-t border-line py-20">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Starting or relaunching a business?
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          I can take you from logo to launch: identity, signage, social media
          and an online shop, with post-launch management so it keeps
          running after handover.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={enquiry}
            className="inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Talk about a brand launch
          </a>
          <Link
            href="/website-quote"
            className="inline-block rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
          >
            Get a website quote ↗
          </Link>
        </div>
      </section>
    </div>
    </BrandBookProvider>
  );
}
