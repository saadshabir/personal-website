import { ImageResponse } from "next/og";
import { SITE_CONFIG, WRITING } from "@/lib/constants";
import { getSharePage, SEO_PAGES, SHARE_IMAGE_EXTENSION, SHARE_IMAGE_SIZE } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

const hostname = new URL(SITE_CONFIG.url).hostname;

export function generateStaticParams() {
  return [...Object.keys(SEO_PAGES), ...WRITING.map(({ slug }) => slug)]
    .map((slug) => ({ file: slug + SHARE_IMAGE_EXTENSION }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  if (!file.endsWith(SHARE_IMAGE_EXTENSION)) return new Response(null, { status: 404 });

  const page = getSharePage(file.slice(0, -SHARE_IMAGE_EXTENSION.length));
  if (!page) return new Response(null, { status: 404 });

  const isHome = page.path === "/";

  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#11111a",
        color: "#eeeeef",
        fontFamily: "sans-serif",
      }}>
        <span style={{ color: "#6acac9", fontSize: 24, fontWeight: 700 }}>
          {isHome ? SITE_CONFIG.focus : SITE_CONFIG.name}
        </span>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{
            fontSize: isHome ? 74 : 66,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}>
            {isHome ? SITE_CONFIG.name : page.title}
          </div>
          {!isHome && (
            <div style={{ color: "#c0c0cc", fontSize: 30, lineHeight: 1.35 }}>
              {page.description}
            </div>
          )}
        </div>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 20,
          borderTop: "1px solid #41414e",
          color: "#c0c0cc",
          fontSize: 22,
        }}>
          <span>{hostname}</span>
          {isHome && <span>{SITE_CONFIG.location}</span>}
        </div>
      </div>
    ),
    {
      ...SHARE_IMAGE_SIZE,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" },
    },
  );
}
