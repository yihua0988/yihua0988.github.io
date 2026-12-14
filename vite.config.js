import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
#import Sitemap from 'vite-plugin-sitemap'

export default defineConfig(({ command }) => ({
  // 若此檔在主站 yihua0988.github.io 維持 '/'；若在 PFvue 子專案請改為 '/PFvue/'
  base: '/',
  plugins: [
    vue(),
    // 僅在本地開發 (npm run dev) 載入 DevTools，避免影響 build
    command === 'serve' ? vueDevTools() : null,
    Sitemap({
      hostname: 'https://yihua0988.github.io',
      readable: true,
      generateRobotsTxt: false, // 避免蓋掉 public/robots.txt；若沒自建可改為 true
      dynamicRoutes: [
        // 1. PFvue 子專案路由（請確認 PFvue 已支援這些直連網址回傳 200，否則建議只留 '/PFvue/'）
        '/PFvue/',
        '/PFvue/fraud-patterns',
        '/PFvue/prevention',
        '/PFvue/anti-deepfake-video',
        '/PFvue/anti-phishing-video',
        '/PFvue/summary',
        '/PFvue/fraud-growth-stats',
        '/PFvue/ai-fraud-news',
        '/PFvue/top-10-frauds',
        '/PFvue/victim-profile',
        '/PFvue/fraud-vulnerabilities',
        '/PFvue/action-plan',
        '/PFvue/anti-investment-video',
        '/PFvue/fraud-interception',
        '/PFvue/anti-fraud-results',
        '/PFvue/one-page-scam',
        '/PFvue/fraud-trends',

        // 2. 獨立靜態專案路徑（請確認是 1150311JSSQL 還是 1150311JavaScriptSQL）
        '/1150527game/',
        '/1150311JSSQL/',
        '/1150311JSSQL/HTML/products_all.html',
        '/1150402point/',
      ],
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))