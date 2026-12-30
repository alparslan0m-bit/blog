import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import { getPostSlug } from "@/utils/getPostPaths";
import { formatMinutesArabic, getReadingTimeMinutes } from "@/utils/getReadingTime";
import { postFilter } from "@/utils/postFilter";
import config from "@/config";

/** Normalize Arabic text for clean Satori rendering (strip tashkeel & avoid LTR BiDi punctuation flips). */
function prepareOgArabic(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, "");
}

export async function getStaticPaths() {
  if (!config.features.dynamicOgImage) {
    return [];
  }

  const posts = await getCollection("posts").then(p =>
    p.filter(post => postFilter(post) && !post.data.ogImage)
  );

  return posts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: post,
  }));
}

export const GET: APIRoute = async ({ props, url }) => {
  if (!config.features.dynamicOgImage) {
    return new Response(null, { status: 404, statusText: "Not found" });
  }

  const fonts = fontData["--font-ibm-plex-sans-arabic"];
  const regularFontPath = getFontPathByWeight(fonts, 400);
  const boldFontPath = getFontPathByWeight(fonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the Arabic font path.");
  }

  const [regularData, boldData] = await Promise.all([
    fetch(experimental_getFontFileURL(regularFontPath, url)).then(res =>
      res.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(boldFontPath, url)).then(res =>
      res.arrayBuffer()
    ),
  ]);

  const tags: string[] = (props.data.tags ?? []).slice(0, 3);
  const readTime = formatMinutesArabic(getReadingTimeMinutes(props.body));
  const rawTitle = prepareOgArabic(props.data.title);
  const endsWithQuestion = rawTitle.endsWith("؟");
  const cleanTitle = endsWithQuestion ? rawTitle.slice(0, -1).trim() : rawTitle;
  const cleanDesc = prepareOgArabic(props.data.description).replace(/\.$/, "");
  const siteTitle = prepareOgArabic(config.site.title).replace(/\.$/, "");

  const svg = await satori(
    {
      key: null,
      type: "div",
      props: {
        style: {
          background: "#0D1017",
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          fontFamily: "IBM Plex Sans Arabic",
          color: "#E9EDF5",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                width: "1200px",
                height: "8px",
                background: "#FF7E33",
                display: "flex",
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: "1056px",
                height: "514px",
                margin: "54px 72px",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "1056px",
                      fontSize: 20,
                      color: "#8F9AB2",
                    },
                    children: [
                      {
                        type: "span",
                        props: { children: readTime },
                      },
                      {
                        type: "div",
                        props: {
                          style: { display: "flex", gap: "10px" },
                          children: tags.map(tag => ({
                            type: "div",
                            props: {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                padding: "6px 16px",
                                borderRadius: "999px",
                                border: "1px solid #2A344A",
                                background: "#141923",
                                color: "#FF7E33",
                              },
                              children: [
                                {
                                  type: "span",
                                  props: { children: prepareOgArabic(tag) },
                                },
                                {
                                  type: "span",
                                  props: {
                                    style: { opacity: 0.75 },
                                    children: "#",
                                  },
                                },
                              ],
                            },
                          })),
                        },
                      },
                    ],
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "20px",
                      width: "1056px",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "baseline",
                            justifyContent: "flex-end",
                            gap: "4px",
                            fontSize: cleanTitle.length > 36 ? 48 : 58,
                            fontWeight: 700,
                            lineHeight: 1.35,
                            textAlign: "right",
                          },
                          children: endsWithQuestion
                            ? [
                                {
                                  type: "span",
                                  props: {
                                    style: { color: "#FF7E33" },
                                    children: "؟",
                                  },
                                },
                                {
                                  type: "span",
                                  props: { children: cleanTitle },
                                },
                              ]
                            : cleanTitle,
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontSize: 25,
                            color: "#9AA6BE",
                            lineHeight: 1.65,
                            maxWidth: "940px",
                            display: "flex",
                            textAlign: "right",
                          },
                          children: cleanDesc,
                        },
                      },
                    ],
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "1056px",
                      borderTop: "1px solid #232B3D",
                      paddingTop: "24px",
                      fontSize: 22,
                      color: "#8F9AB2",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "#E9EDF5",
                            fontWeight: 700,
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  width: "11px",
                                  height: "11px",
                                  borderRadius: "999px",
                                  background: "#FF7E33",
                                  display: "flex",
                                },
                              },
                            },
                            {
                              type: "span",
                              props: { children: siteTitle },
                            },
                          ],
                        },
                      },
                      {
                        type: "span",
                        props: {
                          children: `بقلم ${prepareOgArabic(props.data.author)}`,
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        {
          name: "IBM Plex Sans Arabic",
          data: regularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "IBM Plex Sans Arabic",
          data: boldData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
