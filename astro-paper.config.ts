import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // 1. عدّل هذه الأسطر الأربعة ببياناتك الشخصية
    url: "https://hawamish.example/",
    title: "شيهو 27",
    description:
      "مقالات وملاحظات في بناء البرمجيات الهادئة، وتصميم الواجهات، والأفكار التي تستحق البقاء.",
    author: "اسمك هنا",
    profile: "https://github.com/yourhandle",
    ogImage: "default-og.jpg",
    lang: "ar",
    timezone: "Africa/Cairo",
    dir: "rtl",
  },
  posts: {
    perPage: 6,
    perIndex: 5,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  // 2. حساباتك الشخصية
  socials: [
    { name: "facebook", url: "https://www.facebook.com/mushahin101", linkTitle: "تابعني على فيسبوك" },
    { name: "instagram", url: "https://www.instagram.com/mushahino", linkTitle: "تابعني على إنستغرام" },
    { name: "linkedin", url: "https://eg.linkedin.com/in/mushahino", linkTitle: "تابعني على لينكدإن" },
    { name: "x", url: "https://x.com/sheho000", linkTitle: "تابعني على إكس" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "mail", url: "mailto:?subject=%D9%85%D9%82%D8%A7%D9%84%20%D9%8A%D8%B3%D8%AA%D8%AD%D9%82%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A9&body=" },
  ],
});
