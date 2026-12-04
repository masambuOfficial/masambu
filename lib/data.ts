export const profile = {
  name: "Masambu",
  roles: ["Communications & Creative", "Software Engineering"],
  headline: "I shape how organisations communicate, and build the software behind it",
  location: "Uganda",
  intro:
    "I design and build responsive, mobile-first websites, bridging creative direction and clean full-stack engineering.",
  email: "masambue11@gmail.com",
  phone: "+256 782 440907",
  phoneHref: "tel:+256782440907",
  linkedin: "https://www.linkedin.com/in/masambu/",
  github: "https://github.com/masambuOfficial",
  about:
    "I'm a versatile professional at the intersection of creativity and technology. With a Bachelor of Science in Communication and Media Technology and a Diploma in Information Management Systems, I bring a blend of skills: from multimedia productions to immersive interfaces and full-stack web applications. I thrive where innovation meets aesthetics.",
  education: [
    "BSc in Communication and Media Technology",
    "Diploma in Information Management Systems",
  ],
};

export type CategoryId =
  | "web"
  | "wordpress"
  | "uiux"
  | "graphics"
  | "video";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "web", label: "Web" },
  { id: "wordpress", label: "WordPress" },
  { id: "uiux", label: "UI/UX" },
  { id: "graphics", label: "Brand & Identity" },
  { id: "video", label: "Multimedia" },
];

export type Service = {
  title: string;
  text: string;
  icon: "comms" | "media" | "brand" | "code" | "design";
};

export const tracks: {
  id: string;
  title: string;
  years: number;
  /** Work-filter category opened by "See related work". */
  filter: CategoryId;
  services: Service[];
}[] = [
  {
    id: "creative",
    title: "Communications & Creative",
    years: 11,
    filter: "video",
    services: [
      {
        title: "Communications & awareness strategy",
        text: "Developing communications and awareness strategies: defining the audience and the message, then planning the channels, content and campaigns that carry it.",
        icon: "comms",
      },
      {
        title: "Livestream & audio-visual production",
        text: "Video and livestream production for events, ministries and institutions: planning the audiovisual setup, directing the live stream, and producing episodic series from first shoot to final delivery.",
        icon: "media",
      },
      {
        title: "Brand & visual identity",
        text: "Logos and identity systems for businesses, schools and communities: understanding the brand, sketching and refining the mark, then pairing it with colour and typography that stay consistent across print and screen.",
        icon: "brand",
      },
    ],
  },
  {
    id: "digital",
    title: "Web & Digital Products",
    years: 3,
    filter: "web",
    services: [
      {
        title: "Full-stack development",
        text: "Responsive, mobile-first frontends in Next.js, React and TypeScript, backed by APIs, databases and integrations such as payments and email, built with NestJS and Firebase.",
        icon: "code",
      },
      {
        title: "UI/UX design",
        text: "Interfaces shaped around real workflows, from wireframes to prototypes in Figma.",
        icon: "design",
      },
    ],
  },
];

export type Client = {
  id: string;
  name: string;
  /** Short chip label. */
  short: string;
  blurb: string;
  /** Public YouTube playlist id: new videos added to it appear automatically. */
  playlistId?: string;
  /** Category given to videos pulled from the playlist. */
  playlistCategory?: CategoryId;
};

/**
 * ADD A CLIENT: copy one block below, change the fields, done. Nothing else to edit.
 *   id            lowercase-with-dashes; becomes the page /work/<id>
 *   name / short  full name (headings) and short name (filter chip)
 *   blurb         one line shown under the name
 *   playlistId    optional: a public/unlisted YouTube playlist (the "PL..." part
 *                 of ?list=PL...). Every video in it appears automatically.
 * Then tag each project below with `client: "<id>"`.
 */
const clientList = [
  {
    id: "igad",
    name: "IGAD",
    short: "IGAD",
    blurb: "Audio-visual production, the IGAD Support Platform and the HEPRR RAC meeting site.",
    playlistId: "PLKzbcZTAbMVw",
    playlistCategory: "video",
  },
  {
    id: "likana-safaris",
    name: "Likana Safaris Uganda",
    short: "Likana Safaris",
    blurb: "Travel and tourism websites and platforms.",
  },
  {
    id: "uipe",
    name: "Uganda Institution of Professional Engineers",
    short: "UIPE",
    blurb: "The AEW-AEC conference platform for UNESCO Africa Engineering Week.",
  },
  {
    id: "kingdom-life",
    name: "Kingdom Life Tabernacle",
    short: "KLT",
    blurb: "Website, livestream and episodic video production for the church.",
  },
  {
    id: "refactory",
    name: "Refactory",
    short: "Refactory",
    blurb: "Product design for an information management system.",
  },
  {
    id: "hesfb",
    name: "Higher Education Students' Financing Board",
    short: "HESFB",
    blurb: "Website, communications and livestream production for Uganda's students' loan scheme.",
  },
  {
    id: "kafu-prime-cuts",
    name: "Kafu Prime Cuts",
    short: "Kafu Prime Cuts",
    blurb: "Brand launch: identity, signage, social media and an online shop.",
  },
  {
    id: "various",
    name: "Various clients",
    short: "Various",
    blurb: "Brand identities for businesses, schools and communities.",
  },
] as const satisfies readonly Client[];

export type ClientId = (typeof clientList)[number]["id"];
export type ClientRecord = Client & { id: ClientId };
export const clients: readonly ClientRecord[] = clientList;

export type Project = {
  title: string;
  category: CategoryId;
  client: ClientId;
  /** ISO date; used to sort newest first (playlist videos have one). */
  date?: string;
  /** Hand-picked: leads its client's row on "Show all". */
  featured?: boolean;
  description?: string;
  /** Local image in /public, or a YouTube thumbnail for video items. */
  image: string;
  /** Short mono label shown on the card, e.g. "Next.js · 2025". */
  meta?: string;
  /** Internal route or external URL. */
  href?: string;
  /** YouTube video id; opens in a modal player when set. */
  youtubeId?: string;
  /** The live site is gone: card shows a "No longer live" tag and links nowhere. */
  archived?: boolean;
};

export const projects: Project[] = [
  {
    title: "AEW-AEC Conference Platform",
    client: "uipe",
    category: "web",
    description:
      "Full-stack event management for UNESCO Africa Engineering Week: multilingual, with payments and 1000+ registrations.",
    image: "/images/aewaec-conference-2025.png",
    href: "/projects/aew-aec",
  },
  {
    title: "Kingdom Life Tabernacle",
    client: "kingdom-life",
    category: "wordpress",
    image: "/images/kingdomlifetabernacle.net.png",
    href: "https://kingdomlifetabernacle.net/",
  },
  {
    title: "HESFB Website & Communications",
    client: "hesfb",
    category: "wordpress",
    featured: true,
    description:
      "Redesigned the site, then ran communications, social media, events and livestreams through the 2024 loan application season.",
    image: "/images/hesfb/home-2024.webp",
    href: "/projects/hesfb",
    archived: true,
  },
  {
    title: "IGAD Support Platform",
    client: "igad",
    category: "wordpress",
    image: "/images/igadsupportplatform.org.png",
    href: "https://igadsupportplatform.org/",
  },
  {
    title: "3rd RAC Meeting Event Site",
    client: "igad",
    category: "web",
    date: "2025-11-18",
    description:
      "Event website for the 3rd Regional Advisory Committee meeting of IGAD's HEPRR programme in Lusaka, Zambia: speakers, a three-stage agenda and registration.",
    image: "/images/igad/rac-meeting-2025.webp",
    meta: "Event site · 2025",
    href: "https://racmeeting.netlify.app/",
  },
  {
    title: "Likana Safaris Uganda",
    client: "likana-safaris",
    category: "web",
    image: "/images/likanasafarisuganda.png",
    href: "https://likanasafarisuganda.com/",
  },
  {
    title: "e-BETP Marketplace",
    client: "likana-safaris",
    category: "web",
    image: "/images/ebept.africa.png",
    href: "https://ebetp.africa/",
  },
  {
    title: "AYAD Consults International",
    client: "likana-safaris",
    category: "web",
    image: "/images/ayadconsults.com.png",
    href: "https://ayadconsults.com/",
  },
  {
    title: "Refactory Information Management System",
    client: "refactory",
    category: "uiux",
    description:
      "A clean, intuitive interface for managing student and institutional data, built around simple, efficient workflows.",
    image: "/images/rims-portal.png",
    href: "https://www.figma.com/proto/R5l024UZvT2NOhnaGs6nmn/refactory-IMS?node-id=953-98&node-type=canvas&t=GxO8Qf1wkqlXtXqS-1&scaling=contain&content-scaling=fixed&page-id=402%3A18&starting-point-node-id=892%3A2&show-proto-sidebar=1",
  },
  {
    title: "Kafu Prime Cuts Brand Launch",
    client: "kafu-prime-cuts",
    category: "graphics",
    featured: true,
    description:
      "Identity, a street signpost, three months of Instagram and Facebook, and an online shop for a Kampala butcher.",
    image: "/images/kafu/snapshot.webp",
    meta: "Brand · Social · Web · 2022",
    href: "/projects/kafu-prime-cuts",
  },
  {
    title: "Logo Designs",
    client: "various",
    category: "graphics",
    description: "A selection of brand identities and logo marks.",
    image: "/images/logo-design-process.jpg",
    href: "/logos",
  },
  {
    title: "Students' Loan Scheme Beneficiaries List AY2024/25",
    client: "hesfb",
    category: "video",
    description: "Livestream production and multimedia setup.",
    image: "https://img.youtube.com/vi/lmTdxNdcI3k/hqdefault.jpg",
    youtubeId: "lmTdxNdcI3k",
  },
  {
    title: "Students' Loan Scheme Beneficiaries List AY2023/24",
    client: "hesfb",
    category: "video",
    description: "Livestream production and multimedia setup.",
    image: "https://img.youtube.com/vi/8XyJmarucdA/hqdefault.jpg",
    youtubeId: "8XyJmarucdA",
  },
  {
    title: "Tower of Faith Series: TOF Dedication",
    client: "kingdom-life",
    category: "video",
    description: "A 12-episode series, produced end to end.",
    image: "https://img.youtube.com/vi/5ybZaas_DSY/hqdefault.jpg",
    youtubeId: "5ybZaas_DSY",
  },
  {
    title: "10 Years Celebration of the Kingdom Life Ministry",
    client: "kingdom-life",
    category: "video",
    description: "Full multimedia production for the anniversary event.",
    image: "https://img.youtube.com/vi/23ektKhD5ac/hqdefault.jpg",
    youtubeId: "23ektKhD5ac",
  },
];

export const logos = [
  { src: "/images/flourish-hub.jpg", alt: "Flourish Hub logo" },
  {
    src: "/images/kamonkoli-college-old-students-association.png",
    alt: "Kamonkoli College Old Students' Association logo",
  },
  { src: "/images/foodsitoowa.svg", alt: "FoodSitoowa logo" },
];
