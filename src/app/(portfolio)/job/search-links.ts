import presets from "./search-presets.json";

const dateFilters = {
  day: { label: "Past 24 hours", posts: "past-24h", seconds: 86400, days: 1 },
  week: { label: "Past week", posts: "past-week", seconds: 604800, days: 7 },
} as const;

export type SearchWindow = keyof typeof dateFilters;
export type JobBoard = "linkedin" | "indeed";

export const searchWindows: readonly SearchWindow[] = ["day", "week"];
export const searchWindowLabel = (window: SearchWindow) => dateFilters[window].label;
export const hiringPosts = presets.linkedinPosts;
export const jobTitles = presets.titles;
export const contractTitles = presets.contractTitles;

export function hiringPostUrl(keywords: string, window: SearchWindow) {
  const url = new URL("https://www.linkedin.com/search/results/content/");
  url.searchParams.set("keywords", keywords);
  url.searchParams.set("datePosted", `"${dateFilters[window].posts}"`);
  url.searchParams.set("sortBy", '"date_posted"');
  return url.href;
}

export function remoteJobUrl(
  title: string,
  board: JobBoard,
  window: SearchWindow,
  contract = false,
) {
  const date = dateFilters[window];

  if (board === "indeed") {
    const url = new URL("https://www.indeed.com/jobs");
    url.searchParams.set("q", title);
    url.searchParams.set("l", presets.indeedLocation);
    url.searchParams.set("fromage", String(date.days));
    url.searchParams.set("sort", "date");
    if (contract) url.searchParams.set("jt", "contract");
    return url.href;
  }

  const url = new URL("https://www.linkedin.com/jobs/search/");
  url.searchParams.set("keywords", title);
  url.searchParams.set("geoId", String(presets.linkedinGeoId));
  url.searchParams.set("f_WT", "2");
  url.searchParams.set("f_TPR", `r${date.seconds}`);
  url.searchParams.set("sortBy", "DD");
  if (contract) url.searchParams.set("f_JT", "C");
  return url.href;
}
