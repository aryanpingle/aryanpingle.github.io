export type ArticleId =
  | "hero"
  | "drinker"
  | "eternal"
  | "island"
  | "xkcd"
  | "contact"
  | "website"
  | "blogs"
  | "projects"
  | "table-tennis"
  | "best-animes"
  | "best-films"
  | "best-games";

// Widest screen (in px) that still counts as a phone / tablet
export const SMALL_DEVICE_BREAKPOINT = 720;
export const MEDIUM_DEVICE_BREAKPOINT = 1200;

// Each inner list is one column, top to bottom
export const ARTICLES: Record<"sm" | "md" | "lg", ArticleId[][]> = {
  // Mobile
  sm: [
    [
      "hero",
      "island",
      "blogs",
      "best-animes",
      "drinker",
      "eternal",
      "best-films",
      "contact",
      "projects",
      "table-tennis",
      "best-games",
      "website",
      "xkcd",
    ],
  ],
  // Tablet
  md: [
    ["island", "blogs", "best-animes", "drinker", "projects", "best-games", "contact", "table-tennis"],
    ["hero", "best-films", "eternal", "xkcd", "website"],
  ],
  // Desktop
  lg: [
    ["island", "eternal", "best-films", "projects", "xkcd"],
    ["hero", "table-tennis", "website"],
    ["blogs", "best-animes", "drinker", "contact", "best-games"],
  ],
};
