import type { UIStrings } from "../types";

export default {
  nav: {
    home: "الرئيسية",
    posts: "المقالات",
    tags: "الوسوم",
    about: "عن المدونة",
    archives: "الأرشيف",
    search: "بحث",
  },
  post: {
    publishedAt: "نُشر في",
    updatedAt: "آخر تحديث",
    sharePostIntro: "شارك هذا المقال:",
    sharePostOn: "شارك هذا المقال على {{platform}}",
    sharePostViaEmail: "شارك هذا المقال عبر البريد",
    tagLabel: "الوسوم",
    backToTop: "العودة للأعلى",
    tableOfContents: "محتويات المقال",
    goBack: "رجوع",
    editPage: "تعديل الصفحة",
    previousPost: "المقال السابق",
    nextPost: "المقال التالي",
  },
  pagination: {
    prev: "السابق",
    next: "التالي",
    page: "صفحة",
  },
  home: {
    socialLinks: "حساباتي",
    featured: "مقالات مختارة",
    recentPosts: "أحدث المقالات",
    allPosts: "جميع المقالات",
  },
  footer: {
    copyright: "جميع الحقوق محفوظة",
    allRightsReserved: "",
  },
  pages: {
    tagTitle: "وسم",
    tagDesc: "جميع المقالات المصنّفة تحت وسم",

    tagsTitle: "الوسوم",
    tagsDesc: "تصفّح الموضوعات والوسوم المستخدمة في المقالات.",

    postsTitle: "المقالات",
    postsDesc: "جميع المقالات والملاحظات المنشورة في المدونة.",

    archivesTitle: "الأرشيف",
    archivesDesc: "فهرس زمني لجميع المقالات المنشورة.",

    searchTitle: "بحث",
    searchDesc: "ابحث داخل نصوص جميع المقالات...",
  },
  a11y: {
    skipToContent: "انتقل إلى المحتوى",
    skipTableOfContents: "تخطَّ جدول المحتويات",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    toggleTheme: "تبديل المظهر",
    searchPlaceholder: "ابحث في المقالات...",
    noResults: "لا توجد نتائج مطابقة",
    goToPreviousPage: "الانتقال للصفحة السابقة",
    goToNextPage: "الانتقال للصفحة التالية",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    message: "هذه الصفحة ضاعت بين الهوامش.",
    goHome: "العودة إلى الرئيسية",
  },
} satisfies UIStrings;
