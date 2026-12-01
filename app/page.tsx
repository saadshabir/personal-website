import Link from "next/link";
import localFont from "next/font/local";
import EmailButton from "@/components/EmailButton";
import JsonLd from "@/components/JsonLd";
import { EXPERIENCE, SITE_CONFIG } from "@/lib/constants";
import { AUTHOR, getCanonicalUrl, getPageMetadata } from "@/lib/seo";

// This subset contains the name only. See fonts/README.md before changing it.
const urdu = localFont({
  src: "./fonts/noto-nastaliq-urdu-name.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-urdu",
  adjustFontFallback: "Times New Roman",
});

export const metadata = getPageMetadata("home");

export default function Home() {
  return (
    <div className="portfolio-directory">
      <JsonLd data={{
        "@type": "WebSite",
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.alternateName,
        url: getCanonicalUrl("/"),
        inLanguage: SITE_CONFIG.language,
        publisher: AUTHOR,
      }} />

      <header className="portfolio-identity">
        <div className="portfolio-name">
          <h1>{SITE_CONFIG.name}</h1>
          <bdi className={`portfolio-name-urdu ${urdu.variable}`} lang="ur" dir="rtl">محمد سعد شبیر</bdi>
        </div>
        <p>{SITE_CONFIG.focus}</p>
        <p>{SITE_CONFIG.location}</p>
      </header>

      <nav aria-label="Work experience">
        <ul>
          {EXPERIENCE.map(({ id, company, startDate, endDate }) => (
            <li key={id}>
              <Link className="portfolio-action work-shortcut" href={`/work#${id}`}>
                <span>{company}</span>
                <span className="work-period">
                  <time dateTime={startDate}>{startDate.slice(0, 4)}</time> → <time dateTime={endDate}>{endDate.slice(0, 4)}</time>
                </span>
                <span className="action-mark" aria-hidden="true">[→]</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Technical work">
        <ul>
          <li>
            <Link className="portfolio-action" href="/projects">
              Projects <span className="action-mark" aria-hidden="true">[→]</span>
            </Link>
          </li>
          <li>
            <Link className="portfolio-action" href="/writing">
              Writing <span className="action-mark" aria-hidden="true">[→]</span>
            </Link>
          </li>
          <li>
            <a className="portfolio-action" href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">
              GitHub <span className="action-mark" aria-hidden="true">[↗]</span>
            </a>
          </li>
        </ul>
      </nav>

      <nav aria-label="Professional background">
        <ul>
          <li>
            <Link className="portfolio-action" href="/about">
              About <span className="action-mark" aria-hidden="true">[→]</span>
            </Link>
          </li>
          <li>
            <a className="portfolio-action" href={SITE_CONFIG.resume} target="_blank" rel="noopener noreferrer">
              Résumé <span className="action-mark" aria-hidden="true">[↗]</span>
            </a>
          </li>
        </ul>
      </nav>

      <nav aria-label="Contact">
        <ul>
          <li>
            <div className="directory-email-copy"><EmailButton email={SITE_CONFIG.email} /></div>
            <a className="portfolio-action directory-email-compose" href={`mailto:${SITE_CONFIG.email}`}>
              Email <span className="action-mark" aria-hidden="true">[+]</span>
            </a>
          </li>
          <li>
            <a className="portfolio-action" href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span className="action-mark" aria-hidden="true">[↗]</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
