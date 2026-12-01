import type { Metadata } from "next";
import { SITE_CONFIG, WRITING } from "@/lib/constants";

type SeoPage = {
  path: string;
  title: string;
  description: string;
};

type PageMetadata = SeoPage & { tabTitle: string };

export const SEO_PAGES = {
  home: {
    path: "/",
    title: SITE_CONFIG.focus,
    tabTitle: SITE_CONFIG.alternateName,
    description: SITE_CONFIG.description,
  },
  work: {
    path: "/work",
    title: "Work Experience",
    tabTitle: "Work",
    description:
      "Muhammad Saad Shabir's network technician experience at AriesTECH, supporting Cisco infrastructure and automating network configuration with Python.",
  },
  projects: {
    path: "/projects",
    title: "Network & Systems Projects",
    tabTitle: "Projects",
    description:
      "Muhammad Saad Shabir's networking projects: ZTAP for Kubernetes eBPF policy enforcement, NetScope for Rust packet analysis, and RouteProof for C++ routing simulation.",
  },
  writing: {
    path: "/writing",
    title: "Technical Writing",
    tabTitle: "Writing",
    description:
      "Technical articles by Muhammad Saad Shabir on Kubernetes network policy, eBPF enforcement, zero-trust networking, and formal proofs with Lean 4.",
  },
  about: {
    path: "/about",
    title: "About",
    tabTitle: "About",
    description:
      "About Muhammad Saad Shabir, a Network Technology student at Carleton University building tools for network security, routing, and packet analysis.",
  },
} as const satisfies Record<string, PageMetadata>;

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;
export const SHARE_IMAGE_BASE_PATH = "/og/v2";
export const SHARE_IMAGE_EXTENSION = ".png";

export function getCanonicalUrl(path: string) {
  return new URL(path, SITE_CONFIG.url).href;
}

const authorUrl = getCanonicalUrl(SEO_PAGES.about.path);

export const AUTHOR = {
  "@type": "Person",
  "@id": `${authorUrl}#person`,
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.alternateName,
  url: authorUrl,
  sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
} as const;

export function getShareImage(slug: string, title: string) {
  const url = getCanonicalUrl(`${SHARE_IMAGE_BASE_PATH}/${slug}${SHARE_IMAGE_EXTENSION}`);
  return {
    url,
    secureUrl: url,
    ...SHARE_IMAGE_SIZE,
    type: "image/png",
    alt: slug === "home"
      ? `${SITE_CONFIG.name} | ${title}`
      : `${title} | ${SITE_CONFIG.name}`,
  };
}

function createMetadata(page: PageMetadata, slug: string, publishedAt?: string, updatedAt?: string): Metadata {
  const shareTitle =
    page.path === "/"
      ? `${SITE_CONFIG.name} | ${page.title}`
      : `${page.title} | ${SITE_CONFIG.name}`;
  const url = getCanonicalUrl(page.path);
  const image = getShareImage(slug, page.title);

  return {
    title: page.path === "/" ? { absolute: page.tabTitle } : page.tabTitle,
    description: page.description,
    alternates: { canonical: url },
    robots: { "max-image-preview": "large" },
    openGraph: {
      title: shareTitle,
      description: page.description,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.language.replace("-", "_"),
      images: [image],
      ...(publishedAt
        ? {
            type: "article",
            publishedTime: publishedAt,
            ...(updatedAt && { modifiedTime: updatedAt }),
            authors: [AUTHOR.url],
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: page.description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export function getPageMetadata(key: keyof typeof SEO_PAGES): Metadata {
  return createMetadata(SEO_PAGES[key], key);
}

export function getArticle(slug: string) {
  const article = WRITING.find((entry) => entry.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}

export function getArticleMetadata(slug: string): Metadata {
  const article = getArticle(slug);
  return createMetadata(
    {
      path: article.url,
      title: article.title,
      tabTitle: article.tabTitle,
      description: article.description,
    },
    slug,
    article.publishedAt,
    article.updatedAt,
  );
}

export function getSharePage(slug: string): SeoPage | undefined {
  if (Object.hasOwn(SEO_PAGES, slug)) {
    return SEO_PAGES[slug as keyof typeof SEO_PAGES];
  }
  const article = WRITING.find((entry) => entry.slug === slug);
  if (!article) return undefined;
  return {
    path: article.url,
    title: article.title,
    description: article.description,
  };
}
