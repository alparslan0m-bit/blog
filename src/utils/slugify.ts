import kebabcase from "lodash.kebabcase";
import slugify from "slugify";

const hasNonLatin = (str: string): boolean => /[^\x00-\x7F]/.test(str);

/**
 * Slugify a string cleanly for both Arabic/non-Latin and Latin tags:
 * - Arabic / non-Latin: strips tashkeel (diacritics) and collapses separators to "-"
 * - Latin: standard lowercase slugify
 */
export const slugifyStr = (str: string): string => {
  if (hasNonLatin(str)) {
    const cleaned = str
      .trim()
      // Remove Arabic diacritics (tashkeel) and tatweel
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      // Normalize punctuation and spaces to hyphens
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();
    return cleaned || kebabcase(str);
  }
  return slugify(str, { lower: true });
};

export const slugifyAll = (arr: string[]) => arr.map(str => slugifyStr(str));
