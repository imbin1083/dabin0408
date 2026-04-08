export interface BannerSize {
  id: string;
  name: string;
  width: number;
  height: number;
  aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9" | "1:4" | "1:8" | "4:1" | "8:1";
}

export const BANNER_SIZES: BannerSize[] = [
  { id: "medium-rectangle", name: "Medium Rectangle", width: 300, height: 250, aspectRatio: "1:1" },
  { id: "leaderboard", name: "Leaderboard", width: 728, height: 90, aspectRatio: "8:1" },
  { id: "wide-skyscraper", name: "Wide Skyscraper", width: 160, height: 600, aspectRatio: "1:4" },
  { id: "large-rectangle", name: "Large Rectangle", width: 336, height: 280, aspectRatio: "1:1" },
  { id: "mobile-leaderboard", name: "Mobile Leaderboard", width: 320, height: 50, aspectRatio: "8:1" },
  { id: "square", name: "Square", width: 250, height: 250, aspectRatio: "1:1" },
  { id: "half-page", name: "Half Page", width: 300, height: 600, aspectRatio: "1:4" },
  { id: "billboard", name: "Billboard", width: 970, height: 250, aspectRatio: "4:1" },
];
