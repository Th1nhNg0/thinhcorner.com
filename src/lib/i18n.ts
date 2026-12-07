import { format } from "date-fns";

/** Post date in the post's own language: "Nov 21, 2026" or "21 tháng 11, 2026". */
export function formatPostDate(date: Date, lang: string) {
  return lang === "vi" ? format(date, "d 'tháng' M, yyyy") : format(date, "MMM dd, yyyy");
}

/** Reading time from minutes: "24 min read" or "24 phút đọc". */
export function readingTimeLabel(minutes: number, lang: string) {
  const m = Math.max(1, Math.ceil(minutes));
  return lang === "vi" ? `${m} phút đọc` : `${m} min read`;
}
