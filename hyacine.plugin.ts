import { defineConfig } from "@hyacine/plugin-core";
import articleStatistics from "@hyacine/plugin-article-statistics";
import visibilityTitle from "@hyacine/plugin-visibility-title";

// 站点按需启用官方 Hyacine 插件：当前保留失焦标题切换和文章统计图表。
// 评论、AI、音乐播放器、点击烟花、访问量统计等默认不启用，保持本站原有行为。
export default defineConfig({
  injectPoints: {
    "footer-status": {
      selector: "#footer .status",
      position: "append",
    },
    "post-header": {
      selector: "article.post header",
      position: "after",
    },
    "post-footer": {
      selector: "article.post .body",
      position: "after",
    },
  },
  plugins: [
    visibilityTitle({
      enable: true,
      leaveTitle: "👀我等你回来~",
      returnTitle: "🎉 欢迎回来！",
      restoreDelay: 3000,
    }),
    articleStatistics(),
  ],
});
