/**
 * 将站内绝对路径转换为带 GitHub Pages base 前缀的 URL。
 * 自定义域名时 base 为 '/'；项目站点时为 '/<repo>/'。
 * 所有模板内的站内链接都应走这里，避免部署后资源 404。
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (path === '/' || path === '') return base;
  return `${base}${path.replace(/^\/+/, '')}`;
}
