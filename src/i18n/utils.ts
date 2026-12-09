import { dictionaries, type Locale } from './dictionaries';
import { withBase } from '../utils/url';

export type { Locale } from './dictionaries';

export const locales: Locale[] = ['en', 'zh'];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'zh';
}

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}

export function htmlLang(lang: Locale): string {
  return lang === 'zh' ? 'zh-CN' : 'en';
}

export function ogLocale(lang: Locale): string {
  return lang === 'zh' ? 'zh_CN' : 'en_US';
}

/** 某语言的站点根路径（不含 base）：en -> '/'，zh -> '/zh/' */
export function localeRoot(lang: Locale): string {
  return lang === 'en' ? '/' : '/zh/';
}

/** 语言内的锚点链接（不含 base），如 'products' -> '/#products' 或 '/zh/#products' */
export function localeHref(key: string, lang: Locale): string {
  if (key === 'home') return localeRoot(lang);
  return `${localeRoot(lang)}#${key}`;
}

/** 带 GitHub Pages base 的最终站内链接 */
export function localizedPath(key: string, lang: Locale): string {
  return withBase(localeHref(key, lang));
}

/**
 * 计算切换语言后的路径，尽量保留当前页面。
 * pathname 来自 Astro.url.pathname，可能带 base 前缀，如 '/repo/zh/'。
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const base = import.meta.env.BASE_URL;
  let path = pathname;

  // 1) 剥离 base 前缀
  if (base !== '/' && path.startsWith(base)) {
    path = '/' + path.slice(base.length);
  }

  // 2) 归一化为英文路径
  if (path === '/zh') {
    path = '/';
  } else if (path.startsWith('/zh/')) {
    path = '/' + path.slice('/zh/'.length);
  }

  // 3) 换成目标语言
  const clean = path.startsWith('/') ? path : `/${path}`;
  let result = target === 'en' ? clean : clean === '/' ? '/zh/' : `/zh${clean}`;

  // 4) 加回 base 前缀
  if (base !== '/') {
    result = base + result.replace(/^\//, '');
  }
  return result;
}
