import { defineConfig } from "@hyacine/plugin-core";
import articleStatistics from "@hyacine/plugin-article-statistics";
import siteUptime from "@hyacine/plugin-site-uptime";
import vercount from "@hyacine/plugin-vercount";
import visibilityTitle from "@hyacine/plugin-visibility-title";

// 站点按需启用官方 Hyacine 插件：当前启用失焦标题切换、文章统计图表、建站时长和访问量统计。
// 评论、AI、音乐播放器、点击烟花等仍保持关闭。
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
    siteUptime({
      // 旧 Hexo 站页脚记录的最早年份为 2022；旧记录只有年份，暂按 2022-01-01 起算。
      siteCreatedAt: "2022-01-01T00:00:00+08:00",
      prefixText: "本站已陪伴大家",
    }),
    vercount(),
  ],
});
