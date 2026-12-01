"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PortfolioBack() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const isArticle = pathname.startsWith("/writing/");

  return (
    <div className="portfolio-back">
      <Link className="portfolio-action" href={isArticle ? "/writing" : "/"} prefetch={false}>
        Back <span className="action-mark" aria-hidden="true">[←]</span>
        <span className="sr-only"> to {isArticle ? "writing" : "home"}</span>
      </Link>
    </div>
  );
}
