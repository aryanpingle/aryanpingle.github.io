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
  | "table-tennis";

// Widest screen (in px) that still counts as a phone / tablet
export const SMALL_DEVICE_BREAKPOINT = 720;
export const MEDIUM_DEVICE_BREAKPOINT = 1200;

// Each inner list is one column, top to bottom
export const ARTICLES: Record<"sm" | "md" | "lg", ArticleId[][]> = {
  // Mobile
  sm: [
    ["hero", "island", "blogs", "drinker", "eternal", "contact", "projects", "table-tennis", "website", "xkcd"],
  ],
  // Tablet
  md: [
    ["island", "blogs", "drinker", "projects", "contact", "xkcd"],
    ["hero", "eternal", "website", "table-tennis"],
  ],
  // Desktop
  lg: [
    ["island", "eternal", "table-tennis", "projects"],
    ["hero", "website", "contact"],
    ["blogs", "drinker", "xkcd"],
  ],
};
