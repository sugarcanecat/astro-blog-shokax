import { defineConfig } from "./toolkit/themeConfig";

export default defineConfig({
  siteName: "Sugarcane",
  locale: "zh-CN",
  analytics: {
    googleAnalytics: {
      measurementId: "",
    },
    umami: {
      websiteId: "",
      scriptUrl: "",
    },
  },
  nav: [
    {
      dropbox: { enable: true, items: [] },
      href: "/",
      icon: "i-ri-home-line",
      text: "首页",
    },
    {
      dropbox: { enable: true, items: [] },
      href: "/about/",
      icon: "i-ri-user-3-line",
      text: "关于",
    },
    {
      dropbox: {
        enable: true,
        items: [
          {
            href: "/categories/",
            icon: "i-ri-book-shelf-fill",
            text: "分类",
          },
          {
            href: "/tags/",
            icon: "i-ri-price-tag-3-fill",
            text: "标签",
          },
          {
            href: "/archives/",
            icon: "i-ri-archive-line",
            text: "归档",
          },
        ],
      },
      href: "/random/",
      icon: "i-ri-quill-pen-fill",
      text: "文章",
    },
    {
      dropbox: { enable: true, items: [] },
      href: "/friends/",
      icon: "i-ri-link",
      text: "友链",
    },
    {
      dropbox: { enable: true, items: [] },
      href: "/moments/",
      icon: "i-ri-chat-quote-line",
      text: "动态",
    },
    {
      dropbox: { enable: true, items: [] },
      href: "/statistics/",
      icon: "i-ri-bar-chart-box-line",
      text: "统计",
    },
  ],
  brand: {
    title: "Sugarcane",
    subtitle: "甘蔗",
    logo: "🐭🐭",
  },
  cover: {
    enable: true,
    preload: true,
    advancedCarousel: true,
    fixedCover: {
      enable: false,
      url: "cover-4",
    },
    coverUrls: [],
    nextGradientCover: true,
  },
  sidebar: {
    author: "甘蔗",
    description: "甘蔗🐭🐭的小破站，记录自己的生活~",
    social: {
      github: {
        url: "https://github.com/sugarcanecat",
        icon: "i-ri-github-fill",
        color: "#191717",
      },
      youtube: {
        url: "https://www.youtube.com/@sugarcanecat",
        icon: "i-ri-youtube-fill",
      },
      instagram: {
        url: "https://www.instagram.com/sugarcane3at/",
        icon: "i-ri-instagram-fill",
      },
    },
    menu: [],
  },
  footer: {
    since: 2022,
    icon: {
      name: "sakura rotate",
      color: "#ffc0cb",
    },
    count: true,
    powered: true,
    icp: {
      enable: false,
    },
  },
  tagCloud: {
    startColor: "#72cecf",
    endColor: "#ffbac3",
  },
  widgets: {
    randomPosts: true,
    recentComments: true,
    recentCommentsLimit: 10,
  },
  comments: {
    enable: false,
    waline: {
      serverURL: "",
      lang: "zh-CN",
    },
  },
  hyc: {
    enable: false,
    aiSummary: {
      enable: false,
    },
    aiRecommend: {
      enable: false,
    },
  },
  diagnostics: {
    suppressFsWatcherMaxListenersWarning: true,
  },
  nyxPlayer: {
    enable: false,
  },
  visibilityTitle: {
    enable: true,
    leaveTitle: "👀我等你回来~",
    returnTitle: "🎉 欢迎回来！",
    restoreDelay: 3000,
  },
  home: {
    // 旧站首页只精选有封面图的六个分类；网络安全仍在全部分类页中。
    selectedCategories: [
      { name: "安恒杯", cover: "/images/categories/anheng-cup.webp" },
      { name: "Sui学习", cover: "/images/categories/sui-study.webp" },
      { name: "我所热爱的", cover: "/images/categories/what-i-love.webp" },
      { name: "线上赛", cover: "/images/categories/online-contests.webp" },
      { name: "红明谷杯", cover: "/images/categories/hongminggu-cup.webp" },
      { name: "hgame比赛", cover: "/images/categories/hgame.webp" },
    ],
    pageSize: 10,
    title: {
      behavior: "default",
      customTitle: "",
    },
  },
  layout: {
    mode: "three-column",
    rightSidebar: {
      order: ["announcement", "search", "calendar", "recentMoments", "randomPosts", "tagCloud"],
      announcement: true,
      search: true,
      calendar: true,
      recentMoments: true,
      randomPosts: true,
      tagCloud: true,
    },
  },
  friends: {
    title: "友链",
    description: "朋友们的小站，欢迎来逛逛。",
    comments: false,
    links: [],
  },
  copyright: {
    license: "CC-BY-NC-SA-4.0",
    show: true,
  },
});
