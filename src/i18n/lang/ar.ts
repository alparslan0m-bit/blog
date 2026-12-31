import type { UIStrings } from "../types";

export default {
  nav: {
    home: "الرئيسية",
    posts: "التدوينات",
    tags: "الوسوم",
    about: "",
    archives: "الأرشيف",
    search: "بحث",
  },
  post: {
    publishedAt: "كُتب في",
    updatedAt: "آخر تعديل",
    sharePostIntro: "",
    sharePostOn: "",
    sharePostViaEmail: "",
    tagLabel: "الوسوم",
    backToTop: "العودة للأعلى",
    tableOfContents: "المحتويات",
    goBack: "رجوع",
    editPage: "تعديل",
    previousPost: "التدوينة السابقة",
    nextPost: "التدوينة التالية",
  },
  pagination: {
    prev: "السابق",
    next: "التالي",
    page: "صفحة",
  },
  home: {
    socialLinks: "",
    featured: "",
    recentPosts: "أحدث التدوينات",
    allPosts: "جميع التدوينات",
  },
  footer: {
    copyright: "",
    allRightsReserved: "",
  },
  pages: {
    tagTitle: "وسم",
    tagDesc: "جميع التدوينات تحت وسم",

    tagsTitle: "الوسوم",
    tagsDesc: "الموضوعات المستخدمة في التدوينات.",

    postsTitle: "التدوينات",
    postsDesc: "جميع اليوميات والملاحظات.",

    archivesTitle: "الأرشيف",
    archivesDesc: "فهرس زمني لجميع التدوينات.",

    searchTitle: "بحث",
    searchDesc: "ابحث داخل نصوص التدوينات...",
  },
  a11y: {
    skipToContent: "انتقل إلى المحتوى",
    skipTableOfContents: "تخطَّ جدول المحتويات",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    toggleTheme: "تبديل المظهر",
    searchPlaceholder: "ابحث في التدوينات...",
    noResults: "لا توجد نتائج مطابقة",
    goToPreviousPage: "الصفحة السابقة",
    goToNextPage: "الصفحة التالية",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    message: "هذه الصفحة غير موجودة.",
    goHome: "العودة إلى الرئيسية",
  },
} satisfies UIStrings;
