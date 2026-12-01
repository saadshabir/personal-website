import { EXPERIENCE } from "@/lib/constants";
import ExperienceCard from "@/components/ExperienceCard";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("work");

export default function WorkPage() {
  return (
    <div className="content-page">
      <header className="page-intro">
        <h1>Work</h1>
      </header>
      {EXPERIENCE.map((item) => <ExperienceCard key={item.id} {...item} />)}
    </div>
  );
}
