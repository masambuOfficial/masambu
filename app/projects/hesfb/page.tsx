import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrowserShot, Cta, Label, Story } from "@/components/CaseStudy";
import { profile } from "@/lib/data";

const SLUG = "/projects/hesfb";
const IMG = "/images/hesfb";
const URL = "hesfb.go.ug";

export const metadata: Metadata = {
  title: "HESFB — Website & Communications",
  description:
    "Case study: redesigning the website of Uganda's Higher Education Students' Financing Board, then running its communications, social media, events, livestreams and customer support from December 2023 to December 2024.",
  alternates: { canonical: SLUG },
  openGraph: {
    title: "HESFB — Website & Communications — Masambu",
    description:
      "Website redesign and a year of communications for Uganda's students' loan scheme.",
    url: SLUG,
    type: "article",
    images: [{ url: `${IMG}/home-2024.webp`, alt: "The HESFB website homepage" }],
  },
  twitter: { card: "summary_large_image", images: [`${IMG}/home-2024.webp`] },
};

/** From the site's own analytics (MonsterInsights and Burst Statistics). */
const stats = [
  { value: "38.9K", label: "Sessions in 30 days, during the Feb–Mar 2024 application window" },
  { value: "83K", label: "Pageviews in that same 30 days" },
  { value: "79.7K", label: "Pageviews, July–September 2024" },
  { value: "82.5%", label: "Of visitors on mobile, July–September 2024" },
];

const work = [
  {
    phase: "01",
    title: "Website redesign",
    text: "Worked with HESFB's PR Manager to redesign hesfb.go.ug in WordPress and Elementor, organised around what applicants, loanees, employers and institutions come to do.",
  },
  {
    phase: "02",
    title: "Website management",
    text: "Ran the site day to day: application notices, eligibility and requirements, the loan scheme portfolio, news posts, forms and downloads.",
  },
  {
    phase: "03",
    title: "Social media",
    text: "Managed HESFB's Facebook and X accounts, keeping announcements in step with the website and pointing applicants to the right pages.",
  },
  {
    phase: "04",
    title: "Events, livestreams & support",
    text: "Covered HESFB events, produced livestreams such as the beneficiaries list announcements, and handled customer inquiries.",
  },
];

const pages = [
  {
    src: "eligibility.webp",
    width: 1440,
    height: 1832,
    caption: "Eligibility: who qualifies for a first-year or continuing student loan, and what to submit",
  },
  {
    src: "loan-portfolio.webp",
    width: 1440,
    height: 1219,
    caption: "Loan scheme portfolio: every cohort since 2014, searchable (beneficiary details blurred here)",
  },
];

const livestreams = [
  { id: "lmTdxNdcI3k", title: "Students' Loan Scheme Beneficiaries List AY2024/25" },
  { id: "8XyJmarucdA", title: "Students' Loan Scheme Beneficiaries List AY2023/24" },
];

export default function HesfbPage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <header className="rise py-16 sm:py-24">
        <Link href="/#work" className="text-sm text-muted hover:text-foreground">
          ← Back to work
        </Link>
        <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          HESFB Website &amp; Communications<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Redesigning the website of Uganda&apos;s Higher Education
          Students&apos; Financing Board, then running its communications for
          a year: the site, social media, events, livestreams and customer
          support, through the AY2024/25 loan application season.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {["WordPress", "Elementor", "Web design", "Content", "Social media", "Livestreams", "Events", "Support"].map(
            (t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {t}
              </span>
            ),
          )}
        </div>
        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">Client</dt>
            <dd className="mt-1">Higher Education Students&apos; Financing Board, Uganda</dd>
          </div>
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1">Website redesign, then Communications &amp; PR consultant</dd>
          </div>
          <div>
            <dt className="text-muted">Consultancy</dt>
            <dd className="mt-1">December 2023 – December 2024</dd>
          </div>
        </dl>
        <p className="mt-8 max-w-2xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
          The site has since been taken offline, after HESFB was rationalised
          into the Ministry of Education and Sports. Everything below is from
          captures taken while it was live.
        </p>
      </header>

      <BrowserShot
        src={`${IMG}/home-2024.webp`}
        width={1440}
        height={3296}
        url={URL}
        alt="The HESFB homepage in March 2024"
        caption="The homepage during the AY2024/25 application season, March 2024"
        priority
        className=""
      />

      <dl className="grid grid-cols-2 gap-8 py-16 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.value}>
            <dd className="text-4xl font-semibold tracking-tight">{s.value}</dd>
            <dt className="mt-1 text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>

      <section className="border-t border-line py-16">
        <Label>What I did</Label>
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {work.map((d) => (
            <div key={d.phase} className="bg-background p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">{d.phase}</p>
              <h3 className="mt-6 font-medium">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Redesign" title="Built around what people come to do">
          <p>
            Working with HESFB&apos;s PR Manager, I redesigned the site so the
            main tasks sit up front: separate portals for students, loanees,
            employers and institutions; quick routes to student loans,
            repayment, the HESFB app and notices; and the scheme&apos;s impact
            numbers, with a downloadable report.
          </p>
          <p>
            The hero slider carried campaigns as they came up, such as
            launching loan repayment through Airtel Money and MTN Mobile Money.
          </p>
        </Story>
        <div className="grid gap-8 md:grid-cols-2">
          <BrowserShot
            src={`${IMG}/home-2023.webp`}
            width={1440}
            height={2655}
            url={URL}
            alt="The redesigned HESFB homepage in 2023"
            caption="The redesigned homepage, June 2023"
          />
          <BrowserShot
            src={`${IMG}/home-2023-campaign.webp`}
            width={1440}
            height={2920}
            url={URL}
            alt="The HESFB homepage with the Airtel Money repayment campaign"
            caption="Running the Airtel Money repayment campaign, March 2023"
          />
        </div>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Running the site" title="Through the application season">
          <p>
            From December 2023 I ran HESFB&apos;s communications as a
            consultant. The biggest moment was the AY2024/25 student loan
            application window: the homepage led with the call to apply, and I
            wrote and published the How to Apply guide, which drew 5,306 views
            in its first month and became the fourth most-read page on the
            site.
          </p>
          <p>
            In those 30 days the site served 38,852 sessions and 83,014
            pageviews. Most visitors were in Uganda and 79% were on phones, so
            every notice had to read well on a small screen.
          </p>
        </Story>
        <figure className="mt-10">
          <div className="overflow-hidden rounded-lg border border-line bg-white">
            <Image
              src={`${IMG}/analytics-mar-2024.webp`}
              alt="Site analytics for 26 February to 26 March 2024: 38,852 sessions, 83,014 pageviews, 1m 20s average session, 36% bounce rate"
              width={1540}
              height={644}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            Site analytics, 26 February – 26 March 2024
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Key pages" title="Answers applicants need">
          <p>
            After the homepage and Apply Now, the most visited pages were the
            practical ones: eligibility, the loan scheme portfolio, loans and
            repayment. I kept them current as requirements and cohorts changed.
          </p>
        </Story>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {pages.map((p) => (
            <figure key={p.src}>
              <div className="overflow-hidden border border-line">
                <Image
                  src={`${IMG}/${p.src}`}
                  alt={p.caption}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <Story label="Livestreams" title="Announcing the beneficiaries">
          <p>
            Each year&apos;s list of students awarded loans was announced live.
            I produced the livestreams, from the audiovisual setup to the
            broadcast.
          </p>
        </Story>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {livestreams.map((v) => (
            <figure key={v.id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={v.title}
                className="aspect-video w-full border border-line"
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <figcaption className="mt-3 text-sm text-muted">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Cta
        title="Running communications for an institution?"
        text="I can redesign your website and keep it, your social media and your events running, with the numbers to show for it."
        email={profile.email}
        subject="Website & communications enquiry"
        button="Talk about your communications"
      />
    </div>
  );
}
