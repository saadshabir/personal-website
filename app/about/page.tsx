import IntentLink from "@/components/IntentLink";
import JsonLd from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/constants";
import { AUTHOR, getPageMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = getPageMetadata("about");

const profile = {
  "@type": "ProfilePage",
  url: AUTHOR.url,
  name: `About ${SITE_CONFIG.name}`,
  inLanguage: SITE_CONFIG.language,
  mainEntity: {
    ...AUTHOR,
    description: SEO_PAGES.about.description,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.school,
      url: SITE_CONFIG.schoolUrl,
    },
  },
};

export default function AboutPage() {
  return (
    <div className="content-page about-page">
      <JsonLd data={profile} />
      <header className="page-intro"><h1>About</h1></header>
      <div className="about-copy">
        <p>I&apos;m {SITE_CONFIG.name}, a Network Technology student at {SITE_CONFIG.school} in {SITE_CONFIG.location}.</p>
        <p>I build tools for network security, traffic analysis, and system reliability. I focus on correctness, measuring performance, and understanding how systems behave when something fails.</p>
        <p>I work on Kubernetes network policies with <IntentLink className="text-link" href="/projects#ztap">ZTAP</IntentLink>, routing and failure simulation with <IntentLink className="text-link" href="/projects#routeproof">RouteProof</IntentLink>, and packet and flow analysis with <IntentLink className="text-link" href="/projects#netscope">NetScope</IntentLink>.</p>
        <p>I&apos;m interested in applying those skills to the infrastructure behind payments, trading, and financial markets.</p>
      </div>
      <section className="about-licenses" aria-labelledby="license-heading">
        <h2 id="license-heading">Licenses</h2>
        <ul>
          <li><a className="text-link" href="/licenses/doom-flame.txt">Doom Flame</a></li>
          <li><a className="text-link" href="/licenses/ia-writer-mono.txt">iA Writer Mono</a></li>
          <li><a className="text-link" href="/licenses/noto-nastaliq-urdu.txt">Noto Nastaliq Urdu</a></li>
          <li><a className="text-link" href="/licenses/software-notices.txt">Third-party software notices</a></li>
        </ul>
      </section>
    </div>
  );
}
