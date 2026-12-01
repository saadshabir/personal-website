import { WRITING } from "@/lib/constants";
import Link from "next/link";
import { getPageMetadata } from "@/lib/seo";
import { formatWritingDate } from "@/lib/format-writing-date";

export const metadata = getPageMetadata("writing");

export default function WritingPage() {
  return (
    <div className="content-page">
      <header className="page-intro">
        <h1>Writing</h1>
      </header>
      <div className="writing-list">
        {WRITING.map((item) => (
          <Link key={item.slug} href={item.url} prefetch={false} className="portfolio-action writing-row">
            <time dateTime={item.publishedAt}>{formatWritingDate(item.publishedAt)}</time>
            <h2>{item.title}</h2>
            <span className="action-mark" aria-hidden="true">[→]</span>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
