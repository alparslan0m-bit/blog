import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://hawamish.example/",
    title: "شيهو 27",
    description: "دفتر يوميات وخواطر شخصية.",
    author: "شيهو",
    lang: "ar",
    timezone: "Africa/Cairo",
    dir: "rtl",
  },
  posts: {
    perPage: 10,
    perIndex: 10,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "/admin/#/collections/posts/entries/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});
