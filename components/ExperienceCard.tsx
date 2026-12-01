import { SITE_CONFIG, type Experience } from "@/lib/constants";

const monthAndYear = new Intl.DateTimeFormat(SITE_CONFIG.language, {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function ExperienceCard({ id, position, company, startDate, endDate, description }: Experience) {
  return (
    <article className="experience-row" id={id}>
      <h2>{position}</h2>
      <p>{company}</p>
      <p className="experience-date">
        <time dateTime={startDate}>{monthAndYear.format(new Date(startDate))}</time>
        {" → "}
        <time dateTime={endDate}>{monthAndYear.format(new Date(endDate))}</time>
      </p>
      {description.map((text) => <p className="experience-description" key={text}>{text}</p>)}
    </article>
  );
}
