// Content model for the file-backed CMS. Every shape here maps 1:1 to a JSON
// file under content/ and is editable from the /admin dashboard.

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  /** Must match a key in SOCIAL_ICONS to render an icon. */
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface SiteContent {
  brand: {
    name: string;
    /** Rendered as the wordmark; falls back to `name` when empty. */
    wordmark: string;
    italic: boolean;
  };
  phone: {
    display: string;
    tel: string;
  };
  primaryCta: NavLink;
  topBar: NavLink[];
  primaryNav: NavLink[];
  footer: {
    tagline: string;
    copyright: string;
    columns: FooterColumn[];
    utility: NavLink[];
    social: SocialLink[];
  };
  seo: {
    title: string;
    description: string;
  };
}

export interface ThemeContent {
  colors: {
    brand: string;
    brandDark: string;
    ink: string;
    khaki: string;
    greySection: string;
    background: string;
    foreground: string;
    border: string;
    input: string;
    muted: string;
    mutedForeground: string;
  };
  fonts: {
    /** Keys of FONT_REGISTRY in src/lib/fonts.ts. */
    heading: string;
    body: string;
  };
  typography: {
    headingWeight: number;
    headingLetterSpacing: string;
    headingUppercase: boolean;
    /** Multiplier applied to the root font size. 1 = 16px. */
    baseScale: number;
  };
  radius: string;
}

export interface FeaturedService {
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: NavLink;
}

export interface Review {
  name: string;
  location: string;
  text: string;
}

export interface HeroSlide {
  src: string;
  alt: string;
}

export interface HomeContent {
  hero: {
    headingPrefix: string;
    rotatingWords: string[];
    subline: string;
    slides: HeroSlide[];
    quoteCard: {
      title: string;
      placeholder: string;
      buttonLabel: string;
      callPrefix: string;
    };
  };
  findBranch: {
    heading: string;
    textBeforePhone: string;
    textAfterPhone: string;
    placeholder: string;
    buttonLabel: string;
  };
  promo: {
    heading: string;
    bodyBefore: string;
    code: string;
    bodyAfter: string;
    cta: NavLink;
    image: string;
    imageAlt: string;
    badgeImage: string;
    badgeAlt: string;
  };
  account: {
    eyebrow: string;
    heading: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    body: string;
    features: string[];
  };
  servicesIntro: {
    eyebrow: string;
    heading: string;
    subheading: string;
    body: string;
  };
  services: FeaturedService[];
  guarantee: {
    image: string;
    imageAlt: string;
    eyebrow: string;
    heading: string;
    bodyBefore: string;
    highlight: string;
    bodyAfter: string;
  };
  reviews: {
    eyebrow: string;
    heading: string;
    cta: NavLink;
    items: Review[];
  };
  pestLibrary: {
    backgroundImage: string;
    eyebrow: string;
    heading: string;
    cta: NavLink;
  };
  preFooterCta: {
    eyebrow: string;
    heading: string;
    body: string;
  };
}

export interface PestCard {
  label: string;
  href: string;
  icon: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface PestControlContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    backgroundImage: string;
    imageAlt: string;
    breadcrumbLabel: string;
    heading: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    subheading: string;
    body: string;
  };
  pests: PestCard[];
  whatToExpect: {
    image: string;
    imageAlt: string;
    eyebrow: string;
    heading: string;
    body: string;
    cta: NavLink;
  };
  process: {
    eyebrow: string;
    heading: string;
    steps: ProcessStep[];
  };
  guarantee: {
    eyebrow: string;
    headline: string;
    description: string;
    image: string;
    cta: NavLink;
    stats: { value: string; label: string }[];
  };
  faq: {
    heading: string;
    items: Faq[];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  /** ISO date string, e.g. "2026-08-12". */
  date: string;
  author: string;
  status: "published" | "draft";
  /** Markdown. */
  body: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface BlogIndexContent {
  seo: {
    title: string;
    description: string;
  };
  heading: string;
  intro: string;
}
