import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import config from "@/config";

/** Normalize Arabic text for clean Satori rendering (strip tashkeel & keep BiDi punctuation anchored). */
function prepareOgArabic(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, "");
}

export const GET: APIRoute = async context => {
  const fonts = fontData["--font-ibm-plex-sans-arabic"];
  const regularFontPath = getFontPathByWeight(fonts, 400);
  const boldFontPath = getFontPathByWeight(fonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the Arabic font path.");
  }

  const [regularData, boldData] = await Promise.all([
    fetch(experimental_getFontFileURL(regularFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(boldFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
  ]);

  const hostname = new URL(config.site.url).hostname;
  const siteTitle = prepareOgArabic(config.site.title).replace(/\.$/, "");
  const siteDesc = prepareOgArabic(config.site.description).replace(/\.$/, "");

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
                alignItems: "flex-end",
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
                      alignItems: "center",
                      gap: "12px",
                      fontSize: 22,
                      color: "#8F9AB2",
                    },
                    children: [
                      {
                        type: "span",
                        props: { children: "العدد 01 · مدونة مستقلة" },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            width: "12px",
                            height: "12px",
                            borderRadius: "999px",
                            background: "#FF7E33",
                            display: "flex",
                          },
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
                      gap: "22px",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "baseline",
                            gap: "6px",
                            fontSize: 96,
                            fontWeight: 700,
                            lineHeight: 1.2,
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  width: "18px",
                                  height: "18px",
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
                        type: "div",
                        props: {
                          style: {
                            fontSize: 29,
                            color: "#A4B0C7",
                            lineHeight: 1.65,
                            maxWidth: "880px",
                            display: "flex",
                            textAlign: "right",
                          },
                          children: siteDesc,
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
                        type: "span",
                        props: {
                          style: { color: "#FF7E33", fontWeight: 700 },
                          children: hostname,
                        },
                      },
                      {
                        type: "span",
                        props: { children: prepareOgArabic(config.site.author) },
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
