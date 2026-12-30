import type { CollectionEntry } from "astro:content";

const WORDS_PER_MINUTE = 190;

/**
 * Estimates reading time in minutes from raw markdown/MDX post body.
 * Tuned slightly lower WPM for thoughtful Arabic long-form reading.
 */
export function getReadingTimeMinutes(body?: string): number {
  if (!body) return 1;

  const cleaned = body
    .replace(/^\s*(import|export)\s+.*$/gm, " ")
    .replace(/```[\s\S]*?```/g, match =>
      " " +
      match
        .split(/\s+/)
        .slice(0, Math.ceil(match.split(/\s+/).length * 0.35))
        .join(" ") +
      " "
    )
    .replace(/<[^>]+>/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*_>`~|\[\]()-]/g, " ");

  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatMinutesArabic(mins: number, short = false): string {
  if (mins <= 1) return short ? "دقيقة" : "دقيقة قراءة";
  if (mins === 2) return short ? "دقيقتان" : "دقيقتان قراءة";
  if (mins <= 10) return short ? `${mins} دقائق` : `${mins} دقائق قراءة`;
  return short ? `${mins} دقيقة` : `${mins} دقيقة قراءة`;
}

export function formatReadingTime(
  post: Pick<CollectionEntry<"posts">, "body">
): string {
  return formatMinutesArabic(getReadingTimeMinutes(post.body));
}
