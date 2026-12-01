import { SITE_CONFIG } from "@/lib/constants";

const dateFormats = {
  short: new Intl.DateTimeFormat(SITE_CONFIG.language, {
    month: "short", year: "numeric", timeZone: "UTC",
  }),
  long: new Intl.DateTimeFormat(SITE_CONFIG.language, {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }),
};

export function formatWritingDate(date: string, style: keyof typeof dateFormats = "short") {
  return dateFormats[style].format(new Date(date));
}
