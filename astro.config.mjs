import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages 有两种常见形态，部署前先确认属于哪一种：
// 1) 自定义域名（如 trading.yunmax.cn）：site = https://域名，base = /
// 2) 项目站点（https://<user>.github.io/<repo>）：site = https://<user>.github.io，base = /<repo>
// 也可以在 Actions 的 Repository variables 里设置 SITE_URL / BASE_PATH 覆盖。
const site = process.env.SITE_URL || 'https://trading.yunmax.cn';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  // GitHub Pages 以目录形式托管页面，统一带斜杠最稳妥
  trailingSlash: 'always',
  // 英文在根路径 /，中文在 /zh/，两种语言共用同一套页面模板
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
