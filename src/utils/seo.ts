// Centralized SEO Metadata Engine for politicsmm (https://politicsmm.com)
// Ensures unique, high-CTR titles, descriptions, keywords, OpenGraph, and structured data across routes.

export interface SeoConfig {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  noIndex?: boolean;
  ogType?: string;
  image?: string;
}

export const CANONICAL_SITE_URL = 'https://politicsmm.com';
export const DEFAULT_OG_IMAGE = 'https://politicsmm.com/favicon-512x512.png';
export const DEFAULT_SEO_KEYWORDS =
  'politicsmm, politicsmm.com, india social marketing panel, campaign growth platform, instant upi smm, instagram reels momentum, youtube watchtime boost, telegram subscriber panel, wholesale social reseller api, digital outreach hub';

export const PRIMARY_SEO: SeoConfig = {
  title: "politicsmm – India's High-Speed Campaign & Social Growth Panel",
  description:
    'Accelerate Instagram, YouTube, Telegram, and Facebook growth with politicsmm using zero-fee UPI deposits, real-time tracking, and reseller APIs.',
  keywords: DEFAULT_SEO_KEYWORDS,
  canonicalPath: '/',
  noIndex: false,
  ogType: 'website',
  image: DEFAULT_OG_IMAGE,
};

export const PAGE_SEO_REGISTRY: Record<string, SeoConfig> = {
  home: {
    title: "politicsmm – India's High-Speed Campaign & Social Growth Panel",
    description:
      'Accelerate Instagram, YouTube, Telegram, and Facebook growth with politicsmm using zero-fee UPI deposits, real-time tracking, and reseller APIs.',
    keywords: DEFAULT_SEO_KEYWORDS,
    canonicalPath: '/',
    noIndex: false,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
  },
  services: {
    title: 'Service Directory & Wholesale Rates | politicsmm',
    description:
      'Compare 2,400+ outreach and social engagement packages on politicsmm with live start-time speed telemetry, refill badges, and wholesale pricing.',
    keywords: 'politicsmm services, smm wholesale pricing india, instagram reels views, youtube subscribers panel, telegram channel members',
    canonicalPath: '/services',
    noIndex: false,
  },
  about: {
    title: 'About politicsmm – High-Trust Campaign Growth Network',
    description:
      'Learn how politicsmm delivers reliable public outreach, creator visibility, and automated agency fulfillment backed by 24/7 live human support.',
    keywords: 'about politicsmm, trusted indian smm provider, campaign outreach network, automated smm fulfillment',
    canonicalPath: '/about',
    noIndex: false,
  },
  login: {
    title: 'Sign In to Campaign Workspace | politicsmm',
    description:
      'Log in to politicsmm to launch targeted social orders, check live server delivery metrics, and top up instantly via zero-fee UPI QR.',
    keywords: 'politicsmm login, smm panel sign in, campaign dashboard access, upi smm wallet',
    canonicalPath: '/login',
    noIndex: false,
  },
  register: {
    title: 'Create Free Account – Start in Seconds | politicsmm',
    description:
      'Join politicsmm free to unlock wholesale rates for Instagram, YouTube, Telegram, and Facebook growth with instant API key generation.',
    keywords: 'politicsmm signup, register smm reseller, free smm panel account india',
    canonicalPath: '/register',
    noIndex: false,
  },
  'api-docs': {
    title: 'REST API v2 & Automation Endpoints | politicsmm',
    description:
      'Connect your panel or web app to politicsmm REST API v2 for automated catalog sync, multi-order dispatch, refill triggers, and balance lookups.',
    keywords: 'politicsmm api docs, smm api v2 documentation, reseller panel automation, child panel integration',
    canonicalPath: '/api-docs',
    noIndex: false,
  },
  faq: {
    title: 'FAQ & Help Center – Speeds, Refills & UPI | politicsmm',
    description:
      'Browse step-by-step answers on politicsmm order delivery speeds, non-drop refill guarantees, UTR verification, and reseller child panels.',
    keywords: 'politicsmm faq, smm panel help, upi utr auto verification, non drop refill guide',
    canonicalPath: '/faq',
    noIndex: false,
  },
  blog: {
    title: 'Outreach Insights & Growth Playbooks | politicsmm',
    description:
      'Read actionable digital growth guides from politicsmm covering Instagram discovery signals, YouTube retention metrics, and Telegram scale.',
    keywords: 'politicsmm blog, social growth guide 2026, instagram reels reach, youtube watchtime tips',
    canonicalPath: '/blog',
    noIndex: false,
  },
  contact: {
    title: '24/7 Priority Support – WhatsApp & Telegram | politicsmm',
    description:
      'Connect with politicsmm support specialists on WhatsApp (+91-8795005604), Telegram (@politicsmm), or support tickets for immediate help.',
    keywords: 'politicsmm support, smm customer care whatsapp, telegram @politicsmm',
    canonicalPath: '/contact',
    noIndex: false,
  },
  'child-panels': {
    title: 'Rent a White-Label Child Panel | politicsmm',
    description:
      'Start your own branded SMM storefront connected to politicsmm with automatic service updates, custom markups, and built-in UPI checkouts.',
    keywords: 'politicsmm child panel, rent smm panel website, white label smm business india',
    canonicalPath: '/child-panels',
    noIndex: false,
  },
  affiliates: {
    title: 'Affiliate Rewards – Earn Lifetime Share | politicsmm',
    description:
      'Refer creators, managers, and resellers to politicsmm and earn recurring commission on every verified deposit with instant wallet payouts.',
    keywords: 'politicsmm affiliate program, smm referral commission india',
    canonicalPath: '/affiliates',
    noIndex: false,
  },
  terms: {
    title: 'Terms of Service & Usage Guidelines | politicsmm',
    description:
      'Review politicsmm fair usage policies, refill warranty coverage, refund guidelines, and campaign delivery terms before placing orders.',
    keywords: 'politicsmm terms, smm panel policy, refill terms',
    canonicalPath: '/terms',
    noIndex: false,
  },
  privacy: {
    title: 'Privacy Policy & Data Protection | politicsmm',
    description:
      'Understand how politicsmm protects user privacy, encrypts transaction references, and keeps account details strictly confidential.',
    keywords: 'politicsmm privacy policy, secure smm checkout, data protection',
    canonicalPath: '/privacy',
    noIndex: false,
  },
  auth: {
    title: 'Member Portal – Sign In or Register | politicsmm',
    description:
      'Access your politicsmm account to place social growth orders, track live delivery status, and add instant zero-fee UPI funds.',
    keywords: DEFAULT_SEO_KEYWORDS,
    canonicalPath: '/login',
    noIndex: false,
  },
  dashboard: {
    title: 'Campaign Workspace | politicsmm',
    description: 'Manage active orders, wallet deposits, API keys, and priority tickets on politicsmm.',
    canonicalPath: '/',
    noIndex: true,
  },
  admin: {
    title: 'Operations Console | politicsmm',
    description: 'politicsmm administrative management and service telemetry console.',
    canonicalPath: '/',
    noIndex: true,
  },
};

/**
 * Generates Schema.org BreadcrumbList JSON-LD object for any page
 */
export function generateBreadcrumbSchema(pageName: string, pagePath: string) {
  const cleanPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${CANONICAL_SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: `${CANONICAL_SITE_URL}${cleanPath}`,
      },
    ],
  };
}

/**
 * Updates DOM metadata cleanly, eliminating duplicates and enforcing SEO standards.
 */
export function updateSeoMetadata(config: Partial<SeoConfig> = {}): void {
  if (typeof document === 'undefined') return;

  const title = config.title || PRIMARY_SEO.title;
  const description = config.description || PRIMARY_SEO.description;
  const keywords = config.keywords || PRIMARY_SEO.keywords || DEFAULT_SEO_KEYWORDS;
  const canonicalPath = config.canonicalPath !== undefined ? config.canonicalPath : PRIMARY_SEO.canonicalPath;
  const noIndex = Boolean(config.noIndex);
  const ogType = config.ogType || 'website';
  const image = config.image || DEFAULT_OG_IMAGE;

  // 1. Title
  document.title = title;

  // 2. Meta Description (single source of truth)
  let descMeta = document.querySelector("meta[name='description']") as HTMLMetaElement | null;
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.appendChild(descMeta);
  }
  descMeta.content = description;

  // 3. Meta Keywords
  let keywordsMeta = document.querySelector("meta[name='keywords']") as HTMLMetaElement | null;
  if (!keywordsMeta) {
    keywordsMeta = document.createElement('meta');
    keywordsMeta.name = 'keywords';
    document.head.appendChild(keywordsMeta);
  }
  keywordsMeta.content = keywords;

  // 4. Robots Tag (index, follow vs noindex, nofollow)
  let robotsMeta = document.querySelector("meta[name='robots']") as HTMLMetaElement | null;
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta');
    robotsMeta.name = 'robots';
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.content = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // 5. Canonical Link
  const fullCanonicalUrl = canonicalPath
    ? `${CANONICAL_SITE_URL}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : `${CANONICAL_SITE_URL}/`;

  let canonicalLink = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = fullCanonicalUrl;

  // 6. Open Graph Tags
  const setMetaProperty = (prop: string, val: string) => {
    let el = document.querySelector(`meta[property='${prop}']`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', prop);
      document.head.appendChild(el);
    }
    el.content = val;
  };

  setMetaProperty('og:site_name', 'politicsmm');
  setMetaProperty('og:title', title);
  setMetaProperty('og:description', description);
  setMetaProperty('og:url', fullCanonicalUrl);
  setMetaProperty('og:type', ogType);
  setMetaProperty('og:image', image);
  setMetaProperty('og:locale', 'en_US');

  // 7. Twitter / X Card Tags
  const setMetaName = (name: string, val: string) => {
    let el = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.name = name;
      document.head.appendChild(el);
    }
    el.content = val;
  };

  setMetaName('twitter:card', 'summary_large_image');
  setMetaName('twitter:title', title);
  setMetaName('twitter:description', description);
  setMetaName('twitter:image', image);
}

/**
 * Injects or updates dynamic JSON-LD structured data for fast search indexing.
 */
export function updateStructuredData(schemaData: object | null, scriptId = 'politicsmm-dynamic-ldjson'): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!schemaData) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaData);
}
